import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { GridScene } from './GridScene'
import { useInfrastructureStore } from '../store/useInfrastructureStore'

export function SceneCanvas() {
  const clearSelection = useInfrastructureStore((state) => state.clearSelection)

  return (
    <div className="h-full w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/40 shadow-[0_0_45px_-24px_rgba(56,189,248,0.55)]">
      <Canvas camera={{ position: [8, 7, 10], fov: 42 }} shadows onPointerMissed={clearSelection}>
        <GridScene />
        <OrbitControls enableDamping minDistance={6} maxDistance={26} maxPolarAngle={Math.PI / 2.1} />
      </Canvas>
    </div>
  )
}
