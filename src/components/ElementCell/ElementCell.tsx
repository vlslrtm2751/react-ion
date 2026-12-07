import { Link } from 'react-router-dom'
import type { ElementMeta } from '@/types/element'

interface ElementCellProps {
  element: ElementMeta
}

export function ElementCell({ element }: ElementCellProps) {
  const className = `element-cell element-cell--${element.category}`

  if (element.status === 'planned') {
    return (
      <div
        className={`${className} element-cell--planned`}
        style={{ gridRow: element.period, gridColumn: element.group }}
        aria-label={`${element.symbol}, undiscovered`}
      >
        <span className="element-number">{element.number}</span>
        <strong>{element.symbol}</strong>
        <span className="element-name">undiscovered</span>
      </div>
    )
  }

  return (
    <Link
      className={className}
      style={{ gridRow: element.period, gridColumn: element.group }}
      to={`/e/${element.symbol}`}
      aria-label={`Open ${element.name}`}
    >
      <span className="element-number">{element.number}</span>
      <strong>{element.symbol}</strong>
      <span className="element-name">{element.name}</span>
    </Link>
  )
}
