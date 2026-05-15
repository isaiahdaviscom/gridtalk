import { Box, Cylinder } from '@react-three/drei'

type TransformerProps = {
  isSelected: boolean
  position: [number, number, number]
  onSelect: () => void
}

export function Transformer({ isSelected, position, onSelect }: TransformerProps) {
  return (
    <group position={position} onClick={onSelect}>
      <Box args={[1.6, 0.9, 1]} position={[0, 1.1, 0]} castShadow>
        <meshStandardMaterial color={isSelected ? '#22d3ee' : '#4b5563'} metalness={0.55} roughness={0.45} />
      </Box>
      <Cylinder args={[0.2, 0.2, 0.8, 20]} position={[0.65, 1.1, 0]} castShadow>
        <meshStandardMaterial color={isSelected ? '#67e8f9' : '#d1d5db'} metalness={0.7} roughness={0.3} />
      </Cylinder>
    </group>
  )
}
