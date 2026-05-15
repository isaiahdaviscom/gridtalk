import type { InfrastructureItem } from '../types/infrastructure'

export const infrastructureItems: InfrastructureItem[] = [
  {
    id: 'pole-main',
    name: 'Utility Pole',
    type: 'utility_pole',
    description: 'Supports overhead distribution lines and keeps energized conductors safely elevated.',
    learningNotes: [
      'Poles maintain line clearances over roads and buildings.',
      'Distribution poles often support transformers and protective equipment.',
    ],
    position: [-3, 0, 0],
  },
  {
    id: 'transformer-main',
    name: 'Distribution Transformer',
    type: 'transformer',
    description: 'Steps medium-voltage distribution power down to utilization voltage for homes and businesses.',
    learningNotes: [
      'Transformers change voltage through electromagnetic induction.',
      'Pole-mounted units are common in suburban overhead distribution systems.',
    ],
    position: [0, 0, 0],
  },
  {
    id: 'line-main',
    name: 'Power Line Segment',
    type: 'power_line',
    description: 'Carries electrical energy between grid infrastructure assets in the local distribution network.',
    learningNotes: [
      'Distribution feeders can branch to serve neighborhoods.',
      'Line routing balances efficiency, reliability, and safety requirements.',
    ],
    position: [2.8, 4.6, 0],
  },
]
