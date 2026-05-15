import { infrastructureItems } from '../data/infrastructureData'
import { InfrastructureObject } from '../infrastructure/InfrastructureObject'
import { SceneGround } from './SceneGround'
import { SceneLighting } from './SceneLighting'

export function GridScene() {
  return (
    <>
      <color attach="background" args={['#020617']} />
      <fog attach="fog" args={['#020617', 14, 40]} />
      <SceneLighting />
      <SceneGround />
      <gridHelper args={[50, 50, '#0ea5e9', '#1e293b']} position={[0, 0.01, 0]} />
      {infrastructureItems.map((item) => (
        <InfrastructureObject key={item.id} item={item} />
      ))}
    </>
  )
}
