import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { QAScenario, ChatMessage, Conversation } from '@/types'

interface QAState {
  conversations: Conversation[]
  activeConversationId: string | null
  activeScenario: QAScenario | null
  isListening: boolean

  startNewConversation: (scenario?: QAScenario) => string
  addMessage: (convId: string, message: ChatMessage) => void
  setScenario: (scenario: QAScenario | null) => void
  setListening: (listening: boolean) => void
  deleteConversation: (convId: string) => void
  getActiveConversation: () => Conversation | undefined
}

export const useQAStore = create<QAState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversationId: null,
      activeScenario: null,
      isListening: false,

      startNewConversation: (scenario) => {
        const id = `conv-${Date.now()}`
        const conv: Conversation = {
          id,
          title: scenario ? `${getScenarioName(scenario)}问答` : '通用问答',
          scenario: scenario || null,
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set({
          conversations: [conv, ...get().conversations].slice(0, 20),
          activeConversationId: id,
          activeScenario: scenario || null,
        })
        return id
      },

      addMessage: (convId, message) => {
        set({
          conversations: get().conversations.map(c =>
            c.id === convId
              ? { ...c, messages: [...c.messages, message], updatedAt: new Date().toISOString() }
              : c
          ),
        })
      },

      setScenario: (scenario) => set({ activeScenario: scenario }),

      setListening: (listening) => set({ isListening: listening }),

      deleteConversation: (convId) => {
        const filtered = get().conversations.filter(c => c.id !== convId)
        set({
          conversations: filtered,
          activeConversationId: get().activeConversationId === convId ? null : get().activeConversationId,
        })
      },

      getActiveConversation: () => {
        return get().conversations.find(c => c.id === get().activeConversationId)
      },
    }),
    {
      name: 'med-edu-qa',
      partialize: (state) => ({
        conversations: state.conversations.slice(0, 20),
      }),
    }
  )
)

function getScenarioName(scenario: QAScenario): string {
  const names: Record<QAScenario, string> = {
    nursing: '护理操作',
    medication: '合理用药',
    'public-health': '公共卫生',
    emergency: '急救技能',
    infectious: '传染病防控',
    'health-assessment': '健康评估',
    'mental-health': '心理健康',
    general: '通用咨询',
  }
  return names[scenario] || '通用'
}
