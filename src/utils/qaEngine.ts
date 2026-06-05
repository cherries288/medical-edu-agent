import type { QAItem, QAScenario, UserIdentity, ChatMessage, Source } from '@/types'
import { detectHighRiskQuery, generateSafetyRedirect } from './compliance'
import { buildMedicalAgentMessages, checkSafetyAndGetRedirect, formatMedicalResponse, getDefaultSources } from '@/services/medicalAgent'
import { chatCompletion, chatCompletionStream } from '@/services/deepseek'

/**
 * Hybrid QA matching engine
 * Strategy: Local knowledge base for fast matches → DeepSeek LLM for complex queries
 * With safety/risk detection always running first
 */

interface MatchResult {
  item: QAItem
  score: number
  identityVariant?: { answer: string; followUps: string[] }
}

// ============================================================
// Local KB matching (fast, deterministic)
// ============================================================

/**
 * Tokenize Chinese/English mixed text and extract meaningful tokens
 */
function tokenize(text: string): string[] {
  const normalized = text.toLowerCase().trim()
  const segments = normalized.split(/[，。！？、；：\s,!.?;:]+/).filter(Boolean)

  const tokens: string[] = []
  for (const seg of segments) {
    tokens.push(seg)
    if (/[一-鿿]/.test(seg)) {
      for (let i = 0; i < seg.length - 1; i++) {
        tokens.push(seg.substring(i, i + 2))
      }
      if (seg.length <= 3) {
        for (const char of seg) {
          tokens.push(char)
        }
      }
    }
  }
  return [...new Set(tokens)]
}

function scoreItem(item: QAItem, queryTokens: string[], scenario: QAScenario | null): number {
  let score = 0

  for (const keyword of item.keywords) {
    const kw = keyword.toLowerCase()
    if (queryTokens.some(t => t.includes(kw) || kw.includes(t))) {
      score += 3
    }
    if (queryTokens.join(' ').includes(kw)) {
      score += 1
    }
  }

  for (const pattern of item.patterns) {
    try {
      const regex = new RegExp(pattern, 'i')
      if (regex.test(queryTokens.join(' '))) {
        score += 5
      }
    } catch {
      // Invalid regex, skip
    }
  }

  if (scenario && item.scenarios.includes(scenario)) {
    score *= 2
  }

  return score
}

// ============================================================
// Pure local matching (original fallback)
// ============================================================

export function matchQueryLocal(
  query: string,
  knowledgeBase: QAItem[],
  scenario: QAScenario | null,
  identity: UserIdentity,
): { message: ChatMessage; isRiskRedirect: boolean } {
  // Step 1: Check for high-risk queries
  const riskKeywords = detectHighRiskQuery(query)
  if (riskKeywords.length > 0) {
    return {
      message: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: generateSafetyRedirect(riskKeywords),
        timestamp: new Date().toISOString(),
        scenario: scenario ?? undefined,
        sources: [],
        followUps: ['护理操作规范流程', '常见药物科普知识', '校园传染病防控知识'],
        isBookmarked: false,
      },
      isRiskRedirect: true,
    }
  }

  // Step 2: Tokenize and score
  const queryTokens = tokenize(query)
  const scored: MatchResult[] = knowledgeBase.map(item => ({
    item,
    score: scoreItem(item, queryTokens, scenario),
    identityVariant: item.identityContext?.[identity]
      ? { answer: item.identityContext?.[identity]!.answer, followUps: item.identityContext?.[identity]!.followUps }
      : undefined,
  }))

  scored.sort((a, b) => b.score - a.score)
  const topMatch = scored[0]

  if (topMatch && topMatch.score >= 3) {
    const variant = topMatch.identityVariant
    const answer = variant?.answer || topMatch.item.defaultAnswer
    const followUps = variant?.followUps || topMatch.item.defaultFollowUps

    let content = answer
    if (topMatch.item.disclaimerNote) {
      content += `\n\n---\n> ⚠️ ${topMatch.item.disclaimerNote}`
    }
    if (topMatch.item.sources.length > 0) {
      content += '\n\n---\n**📚 参考来源：**\n'
      topMatch.item.sources.forEach(s => {
        content += `- ${s.title}${s.section ? ` (${s.section})` : ''}\n`
      })
    }

    return {
      message: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content,
        timestamp: new Date().toISOString(),
        scenario: scenario ?? undefined,
        sources: topMatch.item.sources,
        followUps,
      },
      isRiskRedirect: false,
    }
  }

  // Step 6: Fallback response
  return {
    message: {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: `感谢您的提问！作为医学教学辅助工具，我目前的知识库可能未完全覆盖您的问题。

**您可以尝试：**
- 选择具体的场景分类获取更精准的回答
- 使用更具体的医学术语重新描述问题
- 浏览左侧的场景快捷入口，找到您关心的主题

**我目前可以为您解答：**
- 🏥 护理操作规范流程与考核要点
- 💊 常见药物科普与药物相互作用查询
- 🦠 校园传染病防控与公共卫生指引
- 📋 健康风险评估与自测
- 📚 医学教材知识点查询

> ⚠️ 本内容仅供医学教学参考，不构成医疗建议。如有健康问题，请及时就医。`,
      timestamp: new Date().toISOString(),
      scenario: scenario ?? undefined,
      sources: [],
      followUps: ['护理操作规范', '合理用药知识', '公共卫生指引'],
    },
    isRiskRedirect: false,
  }
}

// ============================================================
// Hybrid: Local first, DeepSeek fallback
// ============================================================

export interface HybridOptions {
  forceLLM?: boolean // Skip local KB, go directly to DeepSeek
  maxLocalScore?: number // Threshold: scores below this trigger DeepSeek fallback
}

/**
 * Hybrid query — tries local KB first, falls back to DeepSeek if no good match.
 * Returns { message, isRiskRedirect, usedLLM }
 */
export async function matchQueryHybrid(
  query: string,
  knowledgeBase: QAItem[],
  scenario: QAScenario | null,
  identity: UserIdentity,
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[],
  options: HybridOptions = {},
): Promise<{ message: ChatMessage; isRiskRedirect: boolean; usedLLM: boolean }> {
  // Step 1: Safety check always runs first
  const safetyRedirect = checkSafetyAndGetRedirect(query)
  if (safetyRedirect) {
    return {
      message: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: safetyRedirect,
        timestamp: new Date().toISOString(),
        scenario: scenario ?? undefined,
        sources: [],
        followUps: ['护理操作规范流程', '常见药物科普知识', '校园传染病防控知识'],
        isBookmarked: false,
      },
      isRiskRedirect: true,
      usedLLM: false,
    }
  }

  // Step 2: Try local KB (unless forceLLM)
  const threshold = options.maxLocalScore ?? 3
  if (!options.forceLLM) {
    const queryTokens = tokenize(query)
    const scored: MatchResult[] = knowledgeBase.map(item => ({
      item,
      score: scoreItem(item, queryTokens, scenario),
      identityVariant: item.identityContext?.[identity]
        ? { answer: item.identityContext?.[identity]!.answer, followUps: item.identityContext?.[identity]!.followUps }
        : undefined,
    }))
    scored.sort((a, b) => b.score - a.score)
    const topMatch = scored[0]

    if (topMatch && topMatch.score >= threshold) {
      const variant = topMatch.identityVariant
      const answer = variant?.answer || topMatch.item.defaultAnswer
      const followUps = variant?.followUps || topMatch.item.defaultFollowUps

      let content = answer
      if (topMatch.item.disclaimerNote) {
        content += `\n\n---\n> ⚠️ ${topMatch.item.disclaimerNote}`
      }
      if (topMatch.item.sources.length > 0) {
        content += '\n\n---\n**📚 参考来源：**\n'
        topMatch.item.sources.forEach(s => {
          content += `- ${s.title}${s.section ? ` (${s.section})` : ''}\n`
        })
      }

      return {
        message: {
          id: `msg-${Date.now()}`,
          role: 'assistant',
          content,
          timestamp: new Date().toISOString(),
          scenario: scenario ?? undefined,
          sources: topMatch.item.sources,
          followUps,
        },
        isRiskRedirect: false,
        usedLLM: false,
      }
    }
  }

  // Step 3: Fallback to DeepSeek LLM
  try {
    const messages = buildMedicalAgentMessages(query, {
      identity,
      scenario,
      conversationHistory,
    })

    const response = await chatCompletion({ messages, temperature: 0.7, max_tokens: 2048 })
    const aiContent = response.choices?.[0]?.message?.content || ''

    if (!aiContent) {
      throw new Error('DeepSeek 返回了空内容')
    }

    const sources = getDefaultSources(scenario)
    const formattedContent = formatMedicalResponse(aiContent, sources, scenario)

    // Generate follow-ups based on scenario
    const followUps = generateFollowUps(scenario, query)

    return {
      message: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: formattedContent,
        timestamp: new Date().toISOString(),
        scenario: scenario ?? undefined,
        sources,
        followUps,
      },
      isRiskRedirect: false,
      usedLLM: true,
    }
  } catch (error) {
    // DeepSeek failed — fallback to local
    console.error('DeepSeek API 调用失败，使用本地匹配:', error)
    const localResult = matchQueryLocal(query, knowledgeBase, scenario, identity)
    return { ...localResult, usedLLM: false }
  }
}

// ============================================================
// Streaming query (DeepSeek only)
// ============================================================

export interface StreamCallbacks {
  onToken: (token: string) => void
  onComplete: (fullContent: string, sources: Source[], followUps: string[]) => void
  onError: (error: string) => void
}

/**
 * Stream medical answer from DeepSeek with real-time token delivery
 */
export async function streamQuery(
  query: string,
  identity: UserIdentity,
  scenario: QAScenario | null,
  callbacks: StreamCallbacks,
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[],
): Promise<void> {
  // Safety check
  const safetyRedirect = checkSafetyAndGetRedirect(query)
  if (safetyRedirect) {
    callbacks.onComplete(safetyRedirect, [], ['护理操作规范流程', '常见药物科普知识', '校园传染病防控知识'])
    return
  }

  try {
    const messages = buildMedicalAgentMessages(query, {
      identity,
      scenario,
      conversationHistory,
    })

    let fullContent = ''
    const stream = chatCompletionStream({ messages, temperature: 0.7, max_tokens: 2048 })

    for await (const chunk of stream) {
      fullContent += chunk
      callbacks.onToken(chunk)
    }

    const sources = getDefaultSources(scenario)
    const formattedContent = formatMedicalResponse(fullContent, sources, scenario)
    const followUps = generateFollowUps(scenario, query)

    // If the formatMedicalResponse added content, send the delta
    const delta = formattedContent.substring(fullContent.length)
    if (delta) {
      callbacks.onToken(delta)
    }

    callbacks.onComplete(formattedContent, sources, followUps)
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : '未知错误'
    callbacks.onError(`DeepSeek API 调用失败: ${errMsg}`)
  }
}

// ============================================================
// Helpers
// ============================================================

function generateFollowUps(scenario: QAScenario | null, query: string): string[] {
  const defaultFollowUps = ['请详细说明操作步骤', '这个有什么禁忌症？', '请推荐相关学习资源']

  const sceneFollowUps: Partial<Record<QAScenario, string[]>> = {
    nursing: ['操作中的常见错误有哪些？', '考核时的扣分标准是什么？', '需要准备什么用物？'],
    medication: ['这个药的常见不良反应是什么？', '与其他药物有相互作用吗？', '特殊人群用药注意事项？'],
    'public-health': ['如何做好预防措施？', '校内上报流程是什么？', '密切接触者如何处理？'],
    emergency: ['急救的关键时间窗口是多少？', '操作要点和禁忌有哪些？', '如何判断是否需要急救？'],
    infectious: ['传播途径是什么？', '隔离期需要多久？', '班级出现病例如何处理？'],
    'health-assessment': ['如何解读评估结果？', '什么情况需要线下就医？', '多久做一次评估？'],
    'mental-health': ['如何调节焦虑/压力？', '什么情况需要专业帮助？', '学校心理中心怎么联系？'],
    general: ['请详细说明', '有哪些权威参考来源？', '相关知识点有哪些？'],
  }

  return scenario ? (sceneFollowUps[scenario] || defaultFollowUps) : defaultFollowUps
}

/**
 * Generate conversation title from first user message
 */
export function generateConversationTitle(firstMessage: string): string {
  const trimmed = firstMessage.trim()
  if (trimmed.length <= 20) return trimmed
  return trimmed.substring(0, 20) + '...'
}

/**
 * Legacy matchQuery — now acts as hybrid by default.
 * Kept for backward compatibility with synchronous callers.
 * For full power, use matchQueryHybrid or streamQuery directly.
 */
export function matchQuery(
  query: string,
  knowledgeBase: QAItem[],
  scenario: QAScenario | null,
  identity: UserIdentity,
): { message: ChatMessage; isRiskRedirect: boolean } {
  return matchQueryLocal(query, knowledgeBase, scenario, identity)
}
