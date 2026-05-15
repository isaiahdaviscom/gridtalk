export function SceneGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#1f2937" roughness={0.82} metalness={0.12} />
    </mesh>
  )
}
