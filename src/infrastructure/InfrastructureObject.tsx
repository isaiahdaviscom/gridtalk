import { infrastructureItems } from '../data/infrastructureData'
import { useInfrastructureStore } from '../store/useInfrastructureStore'
import type { InfrastructureItem } from '../types/infrastructure'
import { PowerLine } from './PowerLine'
import { Transformer } from './Transformer'
import { UtilityPole } from './UtilityPole'

type InfrastructureObjectProps = {
  item: InfrastructureItem
}

export function InfrastructureObject({ item }: InfrastructureObjectProps) {
  const selectedId = useInfrastructureStore((state) => state.selectedInfrastructureId)
  const selectInfrastructure = useInfrastructureStore((state) => state.selectInfrastructure)
  const isSelected = selectedId === item.id
  const polePositions = infrastructureItems
    .filter((candidate) => candidate.type === 'utility_pole')
    .map((pole) => pole.position)

  if (item.type === 'utility_pole') {
    return <UtilityPole position={item.position} isSelected={isSelected} onSelect={() => selectInfrastructure(item.id)} />
  }

  if (item.type === 'transformer') {
    return <Transformer position={item.position} isSelected={isSelected} onSelect={() => selectInfrastructure(item.id)} />
  }

  const points: [number, number, number][] = polePositions.length
    ? polePositions.map((pole) => [pole[0], pole[1] + 4.95, pole[2]])
    : [
        [item.position[0] - 2, item.position[1], item.position[2]],
        [item.position[0] + 2, item.position[1], item.position[2]],
      ]

  return <PowerLine points={points} isSelected={isSelected} onSelect={() => selectInfrastructure(item.id)} />
}
