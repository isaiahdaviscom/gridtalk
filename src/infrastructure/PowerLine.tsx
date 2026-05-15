import { Line } from '@react-three/drei'

type PowerLineProps = {
  isSelected: boolean
  points: [number, number, number][]
  onSelect: () => void
}

export function PowerLine({ isSelected, points, onSelect }: PowerLineProps) {
  return (
    <group onClick={onSelect}>
      <Line points={points} color={isSelected ? '#22d3ee' : '#94a3b8'} lineWidth={2.4} />
    </group>
  )
}
