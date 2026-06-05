import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface DisclaimerState {
  hasAccepted: boolean
  acceptedAt: string | null
  accept: () => void
  reset: () => void
}

export const useDisclaimerStore = create<DisclaimerState>()(
  persist(
    (set) => ({
      hasAccepted: false,
      acceptedAt: null,
      accept: () => set({ hasAccepted: true, acceptedAt: new Date().toISOString() }),
      reset: () => set({ hasAccepted: false, acceptedAt: null }),
    }),
    { name: 'med-edu-disclaimer' }
  )
)
