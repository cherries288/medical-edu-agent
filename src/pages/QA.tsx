import { useState, useRef, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { ScrollArea } from '@/components/ui/ScrollArea'
import { Alert } from '@/components/ui/Alert'
import { useQAStore } from '@/store/useQAStore'
import { useUserStore } from '@/store/useUserStore'
import { matchQueryLocal, streamQuery } from '@/utils/qaEngine'
import { qaKnowledgeBase } from '@/data/qa-knowledge'
import ReactMarkdown from 'react-markdown'
import type { QAScenario, ChatMessage, Source } from '@/types'

const SCENARIOS: { id: QAScenario; label: string; icon: string }[] = [
  { id: 'nursing', label: '护理操作', icon: '💉' },
  { id: 'medication', label: '合理用药', icon: '💊' },
  { id: 'public-health', label: '公共卫生', icon: '🦠' },
  { id: 'emergency', label: '急救技能', icon: '🚑' },
  { id: 'infectious', label: '传染病防', icon: '🛡️' },
  { id: 'health-assessment', label: '健康评估', icon: '📋' },
  { id: 'mental-health', label: '心理健康', icon: '🧠' },
  { id: 'general', label: '通用咨询', icon: '💬' },
]

export default function QA() {
  const {
    conversations, activeConversationId, activeScenario,
    startNewConversation, addMessage, setScenario, setListening, isListening,
  } = useQAStore()
  const { identity } = useUserStore()

  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const activeConv = conversations.find(c => c.id === activeConversationId)

  // Check API key status
  useEffect(() => {
    // In production (Vercel), the proxy handles auth — always connected
    if (import.meta.env.PROD) {
      setHasApiKey(true)
      return
    }
    const key = import.meta.env.VITE_DEEPSEEK_API_KEY
    setHasApiKey(!!key && key !== 'sk-your-api-key-here')
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [activeConv?.messages])

  // Scroll while streaming
  useEffect(() => {
    if (isStreaming && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [isStreaming, activeConv?.messages])

  const handleSend = useCallback(async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText || isStreaming) return

    let convId = activeConversationId
    if (!convId) {
      convId = startNewConversation(activeScenario || undefined)
    }

    // Add user message
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    }
    addMessage(convId, userMsg)
    setInput('')

    // Create a placeholder AI message for streaming
    const aiMsgId = `msg-${Date.now()}-ai`
    const aiPlaceholder: ChatMessage = {
      id: aiMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      scenario: activeScenario ?? undefined,
      sources: [],
      followUps: [],
    }
    addMessage(convId, aiPlaceholder)

    setIsStreaming(true)

    // Build conversation history for context
    const conv = useQAStore.getState().conversations.find(c => c.id === convId)
    const history = (conv?.messages || [])
      .filter(m => m.id !== aiMsgId && m.content) // Exclude current placeholder
      .slice(-10)
      .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }))

    // If DeepSeek API key is configured, use streaming
    if (hasApiKey) {
      await streamQuery(
        messageText,
        identity,
        activeScenario,
        {
          onToken: (token) => {
            // Update the AI message with accumulated content
            const currentConv = useQAStore.getState().conversations.find(c => c.id === convId)
            if (!currentConv) return
            const msgs = currentConv.messages.map(m =>
              m.id === aiMsgId
                ? { ...m, content: m.content + token }
                : m
            )
            useQAStore.setState({
              conversations: useQAStore.getState().conversations.map(c =>
                c.id === convId ? { ...c, messages: msgs, updatedAt: new Date().toISOString() } : c
              ),
            })
          },
          onComplete: (fullContent, sources, followUps) => {
            // Update with complete content
            const currentConv = useQAStore.getState().conversations.find(c => c.id === convId)
            if (!currentConv) return
            const msgs = currentConv.messages.map(m =>
              m.id === aiMsgId
                ? { ...m, content: fullContent, sources, followUps }
                : m
            )
            useQAStore.setState({
              conversations: useQAStore.getState().conversations.map(c =>
                c.id === convId ? { ...c, messages: msgs, updatedAt: new Date().toISOString() } : c
              ),
            })
            setIsStreaming(false)
          },
          onError: (error) => {
            // Show error in the AI message
            const currentConv = useQAStore.getState().conversations.find(c => c.id === convId)
            if (!currentConv) { setIsStreaming(false); return }
            const msgs = currentConv.messages.map(m =>
              m.id === aiMsgId
                ? {
                  ...m, content: `❌ **回答生成失败**\n\n${error}\n\n> 💡 系统将使用本地知识库为您提供基础回答。请重新提问或检查API配置。`,
                  followUps: ['护理操作规范', '合理用药知识', '公共卫生指引'],
                }
                : m
            )
            useQAStore.setState({
              conversations: useQAStore.getState().conversations.map(c =>
                c.id === convId ? { ...c, messages: msgs, updatedAt: new Date().toISOString() } : c
              ),
            })
            setIsStreaming(false)
          },
        },
        history,
      )
    } else {
      // Fallback to local matching
      const result = matchQueryLocal(messageText, qaKnowledgeBase, activeScenario, identity)
      const currentConv = useQAStore.getState().conversations.find(c => c.id === convId)
      if (!currentConv) { setIsStreaming(false); return }
      const msgs = currentConv.messages.map(m =>
        m.id === aiMsgId
          ? {
            ...m, content: result.message.content,
            sources: result.message.sources,
            followUps: result.message.followUps,
          }
          : m
      )
      useQAStore.setState({
        conversations: useQAStore.getState().conversations.map(c =>
          c.id === convId ? { ...c, messages: msgs, updatedAt: new Date().toISOString() } : c
        ),
      })
      setIsStreaming(false)
    }
  }, [input, isStreaming, activeConversationId, activeScenario, identity, hasApiKey, startNewConversation, addMessage])

  const handleVoiceInput = useCallback(() => {
    if (!isListening) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (!SpeechRecognition) {
        alert('您的浏览器不支持语音识别功能，请使用Chrome浏览器')
        return
      }
      const recognition = new SpeechRecognition()
      recognition.lang = 'zh-CN'
      recognition.interimResults = false
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setListening(false)
        handleSend(transcript)
      }
      recognition.onerror = () => setListening(false)
      recognition.onend = () => setListening(false)
      recognition.start()
      setListening(true)
    } else {
      setListening(false)
    }
  }, [isListening, setListening, handleSend])

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">智能医学问答</h1>
          <p className="text-sm text-neutral-500 mt-1">
            支持文本/语音输入，由 DeepSeek 大模型提供专业医学知识回答
          </p>
        </div>
        {hasApiKey === false && (
          <Alert variant="warning" className="max-w-md">
            <p className="text-xs">
              ⚠️ DeepSeek API Key 未配置，当前使用本地知识库。
              <br />
              创建 <code>.env</code> 文件并设置 <code>VITE_DEEPSEEK_API_KEY</code> 以启用 AI 智能问答。
            </p>
          </Alert>
        )}
        {hasApiKey && (
          <Badge variant="safe" className="gap-1 text-xs">
            🤖 DeepSeek AI 已连接
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Scenario Shortcuts */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">场景快捷入口</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {SCENARIOS.map(s => (
                <button
                  key={s.id}
                  onClick={() => setScenario(activeScenario === s.id ? null : s.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                    activeScenario === s.id
                      ? 'bg-primary-50 text-primary font-medium'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  <span>{s.icon}</span>
                  <span>{s.label}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Conversation history */}
          <Card className="mt-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">对话历史</CardTitle>
            </CardHeader>
            <CardContent>
              {conversations.length === 0 ? (
                <p className="text-xs text-neutral-400">暂无对话记录</p>
              ) : (
                <div className="space-y-1 max-h-[300px] overflow-auto">
                  {conversations.slice(0, 10).map(conv => (
                    <div
                      key={conv.id}
                      className={`text-xs p-2 rounded cursor-pointer truncate ${
                        conv.id === activeConversationId
                          ? 'bg-primary-50 text-primary'
                          : 'hover:bg-neutral-50'
                      }`}
                      onClick={() => {
                        if (useQAStore.getState().activeConversationId !== conv.id) {
                          useQAStore.setState({ activeConversationId: conv.id })
                        }
                      }}
                    >
                      {conv.title}
                    </div>
                  ))}
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3"
                onClick={() => startNewConversation()}
              >
                + 新对话
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4" ref={scrollRef}>
                {!activeConv || activeConv.messages.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="text-5xl mb-4">💬</div>
                    <h3 className="text-lg font-semibold text-neutral-700 mb-2">
                      欢迎使用智能医学问答
                    </h3>
                    <p className="text-sm text-neutral-500 mb-4">
                      {hasApiKey
                        ? '由 DeepSeek 大模型驱动，为您提供专业医学教学解答'
                        : '请选择左侧场景或直接输入您的问题'}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {SCENARIOS.slice(0, 4).map(s => (
                        <Button
                          key={s.id}
                          variant="outline"
                          size="sm"
                          onClick={() => setScenario(s.id)}
                        >
                          {s.icon} {s.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {activeConv.messages.map(msg => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-xl px-4 py-3 ${
                            msg.role === 'user'
                              ? 'bg-primary text-white'
                              : 'bg-neutral-100 text-neutral-800'
                          }`}
                        >
                          {msg.role === 'assistant' ? (
                            <div className="prose-medical text-sm">
                              {msg.content ? (
                                <ReactMarkdown>{msg.content}</ReactMarkdown>
                              ) : (
                                <div className="flex items-center gap-2 text-neutral-400">
                                  <span className="inline-block w-2 h-2 rounded-full bg-neutral-400 animate-pulse" />
                                  <span className="inline-block w-2 h-2 rounded-full bg-neutral-400 animate-pulse" style={{ animationDelay: '0.15s' }} />
                                  <span className="inline-block w-2 h-2 rounded-full bg-neutral-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
                                  <span className="text-xs ml-1">DeepSeek 思考中...</span>
                                </div>
                              )}
                            </div>
                          ) : (
                            <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                          )}

                          {/* Follow-ups */}
                          {msg.followUps && msg.followUps.length > 0 && msg.content && (
                            <div className="mt-3 pt-3 border-t border-neutral-200">
                              <p className="text-xs text-neutral-500 mb-1">💡 继续提问：</p>
                              <div className="flex flex-wrap gap-1">
                                {msg.followUps.map((fu, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleSend(fu)}
                                    disabled={isStreaming}
                                    className="text-xs px-2 py-1 rounded-full bg-white border border-neutral-200 hover:border-primary hover:text-primary text-neutral-600 transition-colors disabled:opacity-50"
                                  >
                                    {fu}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sources */}
                          {msg.sources && msg.sources.length > 0 && msg.content && (
                            <div className="mt-2 pt-2 border-t border-neutral-200/50">
                              <p className="text-[10px] text-neutral-400">
                                📚 {msg.sources.map(s => s.title).join(' | ')}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Streaming indicator outside message bubbles */}
                    {isStreaming && (
                      <div className="flex justify-start">
                        <div className="bg-neutral-100 rounded-xl px-4 py-2">
                          <div className="flex items-center gap-2 text-neutral-400">
                            <span className="inline-block w-2 h-2 rounded-full bg-neutral-400 animate-pulse" />
                            <span className="inline-block w-2 h-2 rounded-full bg-neutral-400 animate-pulse" style={{ animationDelay: '0.15s' }} />
                            <span className="inline-block w-2 h-2 rounded-full bg-neutral-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
                            <span className="text-xs ml-1">DeepSeek 思考中...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-neutral-200">
              {activeScenario && (
                <div className="mb-2">
                  <Badge variant="info" className="gap-1">
                    {SCENARIOS.find(s => s.id === activeScenario)?.icon}{' '}
                    {SCENARIOS.find(s => s.id === activeScenario)?.label}
                    <button onClick={() => setScenario(null)} className="ml-1 hover:text-primary">
                      ✕
                    </button>
                  </Badge>
                </div>
              )}
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && !isStreaming && handleSend()}
                  placeholder={
                    isStreaming
                      ? 'AI 正在回答中...'
                      : hasApiKey
                        ? '输入您的医学问题，DeepSeek AI 为您解答...'
                        : '输入您的医学问题...'
                  }
                  className="flex-1"
                  disabled={isStreaming}
                />
                <Button
                  variant={isListening ? 'destructive' : 'outline'}
                  size="icon"
                  onClick={handleVoiceInput}
                  title="语音输入"
                  disabled={isStreaming}
                >
                  🎤
                </Button>
                <Button onClick={() => handleSend()} disabled={!input.trim() || isStreaming}>
                  {isStreaming ? '生成中...' : '发送'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
