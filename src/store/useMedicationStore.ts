import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DrugEntry, DrugInteraction, PatientFilter, RiskLevel } from '@/types'

interface InteractionResultItem {
  drugPair: [string, string]
  riskLevel: RiskLevel
  description: string
  mechanism: string
  recommendation: string
  evidenceLevel: string
}

interface MedicationState {
  selectedDrugs: DrugEntry[]
  searchQuery: string
  searchHistory: string[]
  patientFilters: PatientFilter
  interactionResults: InteractionResultItem[]

  addDrug: (drug: DrugEntry) => void
  removeDrug: (id: string) => void
  setSearchQuery: (q: string) => void
  clearSearchHistory: () => void
  setPatientFilter: (filter: Partial<PatientFilter>) => void
  computeInteractions: (interactions: DrugInteraction[]) => void
  clearSelection: () => void
}

const defaultPatientFilters: PatientFilter = {
  pregnancy: false,
  lactation: false,
  hepaticImpairment: false,
  renalImpairment: false,
  isPediatric: false,
  isGeriatric: false,
  allergies: [],
}

export const useMedicationStore = create<MedicationState>()(
  persist(
    (set, get) => ({
      selectedDrugs: [],
      searchQuery: '',
      searchHistory: [],
      patientFilters: defaultPatientFilters,
      interactionResults: [],

      addDrug: (drug) => {
        const existing = get().selectedDrugs.find(d => d.id === drug.id)
        if (existing || get().selectedDrugs.length >= 5) return
        set({
          selectedDrugs: [...get().selectedDrugs, drug],
          searchHistory: get().searchHistory.includes(drug.genericName)
            ? get().searchHistory
            : [drug.genericName, ...get().searchHistory].slice(0, 20),
        })
      },

      removeDrug: (id) => set({ selectedDrugs: get().selectedDrugs.filter(d => d.id !== id) }),

      setSearchQuery: (q) => set({ searchQuery: q }),

      clearSearchHistory: () => set({ searchHistory: [] }),

      setPatientFilter: (filter) => set({ patientFilters: { ...get().patientFilters, ...filter } }),

      computeInteractions: (interactions) => {
        const selected = get().selectedDrugs
        if (selected.length < 2) {
          set({ interactionResults: [] })
          return
        }

        const results: InteractionResultItem[] = []
        for (let i = 0; i < selected.length; i++) {
          for (let j = i + 1; j < selected.length; j++) {
            const match = interactions.find(
              inter =>
                (inter.drugPair[0] === selected[i].id && inter.drugPair[1] === selected[j].id) ||
                (inter.drugPair[0] === selected[j].id && inter.drugPair[1] === selected[i].id)
            )
            if (match) {
              results.push({
                drugPair: [selected[i].id, selected[j].id],
                riskLevel: match.riskLevel,
                description: match.description,
                mechanism: match.mechanism,
                recommendation: match.recommendation,
                evidenceLevel: match.evidenceLevel,
              })
            }
          }
        }
        set({ interactionResults: results })
      },

      clearSelection: () => set({ selectedDrugs: [], interactionResults: [] }),
    }),
    {
      name: 'med-edu-medication',
      partialize: (state) => ({ searchHistory: state.searchHistory }),
    }
  )
)
