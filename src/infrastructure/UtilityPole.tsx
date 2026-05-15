import { Cylinder } from '@react-three/drei'

type UtilityPoleProps = {
  isSelected: boolean
  position: [number, number, number]
  onSelect: () => void
}

export function UtilityPole({ isSelected, position, onSelect }: UtilityPoleProps) {
  return (
    <group position={position} onClick={onSelect}>
      <Cylinder args={[0.12, 0.12, 5.2, 12]} position={[0, 2.6, 0]} castShadow>
        <meshStandardMaterial color={isSelected ? '#38bdf8' : '#9a7b60'} />
      </Cylinder>
      <mesh position={[0, 5, 0]} castShadow>
        <boxGeometry args={[1.4, 0.12, 0.18]} />
        <meshStandardMaterial color={isSelected ? '#67e8f9' : '#9ca3af'} />
      </mesh>
    </group>
  )
}
