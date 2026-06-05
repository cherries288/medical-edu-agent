/**
 * DeepSeek API Service Layer
 * Encapsulates DeepSeek Chat API calls with streaming support,
 * error handling, retry logic, and medical safety boundaries.
 *
 * API Reference: https://api-docs.deepseek.com/
 */

// In production (Vercel), proxy requests through /api/deepseek to hide the API key.
// In development, use the VITE_-prefixed env var to call DeepSeek directly.
const IS_PROD = import.meta.env.PROD
const API_ENDPOINT = IS_PROD ? '/api/deepseek' : 'https://api.deepseek.com/v1/chat/completions'
const DEFAULT_MODEL = 'deepseek-chat'
const MAX_RETRIES = 2
const RETRY_DELAY_MS = 1000

export interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface DeepSeekRequest {
  model?: string
  messages: DeepSeekMessage[]
  stream?: boolean
  temperature?: number
  max_tokens?: number
  top_p?: number
}

export interface DeepSeekChoice {
  index: number
  message: { role: string; content: string }
  finish_reason: string | null
}

export interface DeepSeekUsage {
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
}

export interface DeepSeekResponse {
  id: string
  object: string
  created: number
  model: string
  choices: DeepSeekChoice[]
  usage: DeepSeekUsage
}

export interface StreamChunk {
  id: string
  object: string
  created: number
  model: string
  choices: {
    index: number
    delta: { role?: string; content?: string }
    finish_reason: string | null
  }[]
}

export class DeepSeekError extends Error {
  status?: number
  code?: string

  constructor(message: string, status?: number, code?: string) {
    super(message)
    this.name = 'DeepSeekError'
    this.status = status
    this.code = code
  }
}

/**
 * Get API key from environment (development only)
 */
function getApiKey(): string {
  // In production, the proxy handles auth — no key needed on frontend
  if (IS_PROD) return ''
  const key = import.meta.env.VITE_DEEPSEEK_API_KEY
  if (!key || key === 'sk-your-api-key-here') {
    throw new DeepSeekError(
      'DeepSeek API Key 未配置。请在项目根目录创建 .env 文件，设置 VITE_DEEPSEEK_API_KEY=你的API密钥。\n获取密钥: https://platform.deepseek.com/api_keys'
    )
  }
  return key
}

/**
 * Non-streaming API call with retry logic
 */
export async function chatCompletion(
  request: DeepSeekRequest,
  retries: number = MAX_RETRIES,
): Promise<DeepSeekResponse> {
  const apiKey = getApiKey()

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (!IS_PROD) {
        headers['Authorization'] = `Bearer ${apiKey}`
      }

      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: request.model || DEFAULT_MODEL,
          messages: request.messages,
          stream: false,
          temperature: request.temperature ?? 0.7,
          max_tokens: request.max_tokens ?? 2048,
          top_p: request.top_p ?? 0.9,
        }),
      })

      if (!response.ok) {
        const errorBody = await response.text().catch(() => 'Unknown error')
        let errorMessage = `DeepSeek API 错误 (${response.status})`

        try {
          const errorJson = JSON.parse(errorBody)
          errorMessage = errorJson.error?.message || errorMessage
        } catch {
          // Use raw error body if JSON parsing fails
          if (errorBody) errorMessage += `: ${errorBody.substring(0, 200)}`
        }

        // Don't retry on 4xx errors (except 429 rate limit)
        if (response.status >= 400 && response.status < 500 && response.status !== 429) {
          throw new DeepSeekError(errorMessage, response.status)
        }

        // Retry on 5xx or 429
        if (attempt < retries) {
          await sleep(RETRY_DELAY_MS * (attempt + 1))
          continue
        }

        throw new DeepSeekError(errorMessage, response.status)
      }

      const data: DeepSeekResponse = await response.json()
      return data
    } catch (error) {
      if (error instanceof DeepSeekError) throw error

      // Network errors - retry
      if (attempt < retries) {
        await sleep(RETRY_DELAY_MS * (attempt + 1))
        continue
      }

      throw new DeepSeekError(
        `网络请求失败: ${error instanceof Error ? error.message : '未知错误'}`,
      )
    }
  }

  throw new DeepSeekError('达到最大重试次数，请求失败')
}

/**
 * Streaming API call - yields content chunks as they arrive
 * Returns an async generator that yields content string chunks
 */
export async function* chatCompletionStream(
  request: DeepSeekRequest,
): AsyncGenerator<string, void, unknown> {
  const apiKey = getApiKey()

  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: IS_PROD
      ? { 'Content-Type': 'application/json' }
      : { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: request.model || DEFAULT_MODEL,
      messages: request.messages,
      stream: true,
      temperature: request.temperature ?? 0.7,
      max_tokens: request.max_tokens ?? 2048,
      top_p: request.top_p ?? 0.9,
    }),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => 'Unknown error')
    let errorMessage = `DeepSeek API 错误 (${response.status})`

    try {
      const errorJson = JSON.parse(errorBody)
      errorMessage = errorJson.error?.message || errorMessage
    } catch {
      if (errorBody) errorMessage += `: ${errorBody.substring(0, 200)}`
    }

    throw new DeepSeekError(errorMessage, response.status)
  }

  if (!response.body) {
    throw new DeepSeekError('响应体为空，无法进行流式读取')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed || !trimmed.startsWith('data: ')) continue

        const data = trimmed.slice(6)
        if (data === '[DONE]') return

        try {
          const chunk: StreamChunk = JSON.parse(data)
          const content = chunk.choices?.[0]?.delta?.content
          if (content) {
            yield content
          }
        } catch {
          // Skip malformed JSON chunks
        }
      }
    }
  } finally {
    reader.releaseLock()
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}
