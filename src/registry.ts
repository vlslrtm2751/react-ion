import { lazy } from 'react'
import { catalog } from '@/elements/catalog'
import type { ElementEntry, ExperimentModule } from '@/types/element'

const modules = import.meta.glob<ExperimentModule>('./elements/*/index.tsx')

// './elements/Sp/index.tsx' → 'Sp'
const loaders = new Map(
  Object.entries(modules).map(([path, load]) => [path.split('/')[2], load]),
)

/**
 * lazy()는 모듈 수준에서 한 번만 만든다. 렌더 안에서 호출하면 렌더마다 새
 * 컴포넌트 타입이 되어 실험이 리마운트된다 (DESIGN.md 7장).
 */
export const elements: ElementEntry[] = catalog.map((spec) => {
  const load = loaders.get(spec.symbol)
  return {
    ...spec,
    status: load ? 'done' : 'planned',
    Experiment: load ? lazy(load) : undefined,
  }
})

export const getElement = (symbol: string) =>
  elements.find((e) => e.symbol.toLowerCase() === symbol.toLowerCase())

export const getNeighbors = (number: number) => ({
  prev: elements.find((e) => e.number === number - 1),
  next: elements.find((e) => e.number === number + 1),
})

export const discoveredCount = elements.filter(
  (e) => e.status === 'done',
).length
