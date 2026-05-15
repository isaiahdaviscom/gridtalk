export type InfrastructureType = 'utility_pole' | 'transformer' | 'power_line'

export type InfrastructureItem = {
  id: string
  name: string
  type: InfrastructureType
  description: string
  learningNotes: string[]
  position: [number, number, number]
}
