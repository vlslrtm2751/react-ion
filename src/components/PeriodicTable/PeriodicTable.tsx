import { ElementCell } from '@/components/ElementCell/ElementCell'
import { elements } from '@/registry'

export function PeriodicTable() {
  // TODO: Add filter/search/favorites UI only after the element registry grows.
  return (
    <div className="periodic-table" aria-label="React interaction experiments">
      {elements.map((element) => (
        <ElementCell key={element.symbol} element={element} />
      ))}
    </div>
  )
}
