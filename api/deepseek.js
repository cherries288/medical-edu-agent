/**
 * Vercel Serverless Function — DeepSeek API Proxy
 *
 * Hides the DeepSeek API key on the server side.
 * Frontend calls /api/deepseek instead of api.deepseek.com directly.
 */

const DEEPSEEK_BASE = 'https://api.deepseek.com/v1/chat/completions'

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'DEEPSEEK_API_KEY not configured on server' })
  }

  try {
    const response = await fetch(DEEPSEEK_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(req.body),
    })

    // Stream the response back
    if (req.body.stream) {
      res.setHeader('Content-Type', 'text/event-stream')
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('Connection', 'keep-alive')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        res.write(decoder.decode(value, { stream: true }))
      }
      res.end()
    } else {
      const data = await response.json()
      res.status(response.status).json(data)
    }
  } catch (error) {
    console.error('DeepSeek proxy error:', error)
    res.status(502).json({ error: 'Failed to reach DeepSeek API: ' + error.message })
  }
}
