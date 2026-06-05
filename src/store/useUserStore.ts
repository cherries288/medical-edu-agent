import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserIdentity, UserProfile, Bookmark, HealthRecord, LearningProgress, QuizScore, ErrorCollectionItem } from '@/types'

interface UserState {
  identity: UserIdentity
  nickname: string
  avatarSeed: string
  bookmarks: Bookmark[]
  healthRecords: HealthRecord[]
  learningProgress: LearningProgress[]
  quizScores: QuizScore[]
  errorCollection: ErrorCollectionItem[]

  setIdentity: (id: UserIdentity) => void
  setNickname: (name: string) => void
  setAvatarSeed: (seed: string) => void
  addBookmark: (bm: Bookmark) => void
  removeBookmark: (id: string) => void
  addHealthRecord: (record: HealthRecord) => void
  removeHealthRecord: (id: string) => void
  addQuizScore: (score: QuizScore) => void
  addErrorToCollection: (item: ErrorCollectionItem) => void
  markErrorReviewed: (operationId: string, errorPointId: string) => void
  updateLearningProgress: (progress: LearningProgress) => void
  getLearningProgressForOperation: (operationId: string) => LearningProgress | undefined
  clearAllData: () => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      identity: 'student',
      nickname: '',
      avatarSeed: Math.random().toString(36).substring(7),
      bookmarks: [],
      healthRecords: [],
      learningProgress: [],
      quizScores: [],
      errorCollection: [],

      setIdentity: (identity) => set({ identity }),
      setNickname: (nickname) => set({ nickname }),
      setAvatarSeed: (seed) => set({ avatarSeed: seed }),

      addBookmark: (bm) => {
        const exists = get().bookmarks.find(b => b.id === bm.id)
        if (!exists) set({ bookmarks: [...get().bookmarks, bm] })
      },
      removeBookmark: (id) => set({ bookmarks: get().bookmarks.filter(b => b.id !== id) }),

      addHealthRecord: (record) => set({ healthRecords: [...get().healthRecords, record] }),
      removeHealthRecord: (id) => set({ healthRecords: get().healthRecords.filter(r => r.id !== id) }),

      addQuizScore: (score) => set({ quizScores: [...get().quizScores, score] }),

      addErrorToCollection: (item) => {
        const exists = get().errorCollection.find(e => e.errorPointId === item.errorPointId && e.operationId === item.operationId)
        if (!exists) set({ errorCollection: [...get().errorCollection, item] })
      },

      markErrorReviewed: (operationId, errorPointId) => {
        set({
          errorCollection: get().errorCollection.map(e =>
            e.operationId === operationId && e.errorPointId === errorPointId ? { ...e, reviewed: true } : e
          )
        })
      },

      updateLearningProgress: (progress) => {
        const existing = get().learningProgress.findIndex(p => p.operationId === progress.operationId)
        if (existing >= 0) {
          const updated = [...get().learningProgress]
          updated[existing] = { ...updated[existing], ...progress, lastAccessed: new Date().toISOString() }
          set({ learningProgress: updated })
        } else {
          set({ learningProgress: [...get().learningProgress, { ...progress, lastAccessed: new Date().toISOString() }] })
        }
      },

      getLearningProgressForOperation: (operationId) => {
        return get().learningProgress.find(p => p.operationId === operationId)
      },

      clearAllData: () => set({
        identity: 'student',
        nickname: '',
        bookmarks: [],
        healthRecords: [],
        learningProgress: [],
        quizScores: [],
        errorCollection: [],
      }),
    }),
    { name: 'med-edu-user' }
  )
)
