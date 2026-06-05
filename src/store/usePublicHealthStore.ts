import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AssessmentResult, AssessmentScale } from '@/types'

interface PublicHealthState {
  selectedDisease: string | null
  dashboardDiseaseFilter: string
  assessmentAnswers: Record<string, string | number>
  assessmentResults: AssessmentResult[]
  screeningReports: AssessmentResult[]

  selectDisease: (id: string | null) => void
  setDashboardFilter: (filter: string) => void
  answerAssessmentQuestion: (qId: string, answer: string | number) => void
  submitAssessment: (scale: AssessmentScale) => AssessmentResult
  saveScreeningReport: (report: AssessmentResult) => void
  clearAssessment: () => void
  clearReports: () => void
}

export const usePublicHealthStore = create<PublicHealthState>()(
  persist(
    (set, get) => ({
      selectedDisease: null,
      dashboardDiseaseFilter: 'all',
      assessmentAnswers: {},
      assessmentResults: [],
      screeningReports: [],

      selectDisease: (id) => set({ selectedDisease: id }),

      setDashboardFilter: (filter) => set({ dashboardDiseaseFilter: filter }),

      answerAssessmentQuestion: (qId, answer) => {
        set({ assessmentAnswers: { ...get().assessmentAnswers, [qId]: answer } })
      },

      submitAssessment: (scale) => {
        const answers = get().assessmentAnswers
        let totalScore = 0
        scale.questions.forEach(q => {
          const answer = answers[q.id]
          if (answer !== undefined && answer !== '') {
            const option = q.options.find(o => o.value === answer)
            if (option) totalScore += option.score
          }
        })

        // Determine risk level based on thresholds
        let riskLevel = 'unknown'
        let recommendations: string[] = []
        for (const threshold of scale.scoringRules.thresholds) {
          if (totalScore >= threshold.min && totalScore <= threshold.max) {
            riskLevel = threshold.label
            recommendations = scale.recommendations[threshold.level] || []
            break
          }
        }

        const result: AssessmentResult = {
          id: `assessment-${Date.now()}`,
          scaleId: scale.id,
          scaleName: scale.name,
          date: new Date().toISOString(),
          answers: { ...answers },
          totalScore,
          riskLevel,
          recommendations,
        }

        set({ assessmentResults: [...get().assessmentResults, result] })
        return result
      },

      saveScreeningReport: (report) => {
        set({ screeningReports: [...get().screeningReports, report] })
      },

      clearAssessment: () => set({ assessmentAnswers: {} }),

      clearReports: () => set({ assessmentResults: [], screeningReports: [] }),
    }),
    {
      name: 'med-edu-public-health',
      partialize: (state) => ({
        assessmentResults: state.assessmentResults,
        screeningReports: state.screeningReports,
      }),
    }
  )
)
