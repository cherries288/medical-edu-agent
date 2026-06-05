import { create } from 'zustand'
import type { QuizScore, ErrorCollectionItem } from '@/types'
import { useUserStore } from './useUserStore'

interface NursingState {
  selectedOperation: string | null
  currentStepIndex: number
  checkedEquipment: Record<string, string[]>
  quizState: 'idle' | 'in-progress' | 'completed'
  currentQuizScore: number | null
  voiceEnabled: boolean
  voiceRate: number

  selectOperation: (id: string) => void
  setStep: (index: number) => void
  nextStep: () => void
  prevStep: () => void
  toggleEquipment: (opId: string, itemId: string) => void
  startQuiz: () => void
  submitQuiz: (answers: { errorPointId: string; selected: string }[], operationId: string, operationName: string, errors: { errorPointId: string; description: string; correction: string }[]) => void
  resetQuiz: () => void
  toggleVoice: () => void
  setVoiceRate: (rate: number) => void
  reset: () => void
}

export const useNursingStore = create<NursingState>()((set, get) => ({
  selectedOperation: null,
  currentStepIndex: 0,
  checkedEquipment: {},
  quizState: 'idle',
  currentQuizScore: null,
  voiceEnabled: false,
  voiceRate: 1.0,

  selectOperation: (id) => set({ selectedOperation: id, currentStepIndex: 0, quizState: 'idle', currentQuizScore: null }),

  setStep: (index) => set({ currentStepIndex: index }),

  nextStep: () => {
    const { currentStepIndex } = get()
    set({ currentStepIndex: currentStepIndex + 1 })
  },

  prevStep: () => {
    const { currentStepIndex } = get()
    if (currentStepIndex > 0) set({ currentStepIndex: currentStepIndex - 1 })
  },

  toggleEquipment: (opId, itemId) => {
    const current = get().checkedEquipment[opId] || []
    const updated = current.includes(itemId) ? current.filter(i => i !== itemId) : [...current, itemId]
    set({ checkedEquipment: { ...get().checkedEquipment, [opId]: updated } })
  },

  startQuiz: () => set({ quizState: 'in-progress' }),

  submitQuiz: (answers, operationId, operationName, errors) => {
    const totalQuestions = answers.length
    const correctAnswers = answers.filter(a => a.selected === 'correct').length
    const score = Math.round((correctAnswers / totalQuestions) * 100)

    const quizScore: QuizScore = {
      id: `quiz-${Date.now()}`,
      operationId,
      operationName,
      score,
      totalPoints: 100,
      date: new Date().toISOString(),
      errors: errors.map(e => ({ errorPointId: e.errorPointId, description: e.description })),
    }

    // Save errors to user store
    errors.forEach(e => {
      const item: ErrorCollectionItem = {
        operationId,
        operationName,
        errorPointId: e.errorPointId,
        description: e.description,
        correction: e.correction,
        encounteredAt: new Date().toISOString(),
        reviewed: false,
      }
      useUserStore.getState().addErrorToCollection(item)
    })

    useUserStore.getState().addQuizScore(quizScore)

    set({ quizState: 'completed', currentQuizScore: score })
  },

  resetQuiz: () => set({ quizState: 'idle', currentQuizScore: null }),

  toggleVoice: () => set({ voiceEnabled: !get().voiceEnabled }),

  setVoiceRate: (rate) => set({ voiceRate: rate }),

  reset: () => set({
    selectedOperation: null,
    currentStepIndex: 0,
    checkedEquipment: {},
    quizState: 'idle',
    currentQuizScore: null,
  }),
}))
