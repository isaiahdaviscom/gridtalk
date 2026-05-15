import { create } from 'zustand'
import { infrastructureItems } from '../data/infrastructureData'

type InfrastructureState = {
  selectedInfrastructureId: string | null
  selectInfrastructure: (id: string) => void
  clearSelection: () => void
}

export const useInfrastructureStore = create<InfrastructureState>((set) => ({
  selectedInfrastructureId: infrastructureItems[0]?.id ?? null,
  selectInfrastructure: (id) => set({ selectedInfrastructureId: id }),
  clearSelection: () => set({ selectedInfrastructureId: null }),
}))
