export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight
        castShadow
        position={[8, 14, 4]}
        intensity={1.6}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-6, 6, -6]} intensity={0.45} color="#0ea5e9" />
    </>
  )
}
