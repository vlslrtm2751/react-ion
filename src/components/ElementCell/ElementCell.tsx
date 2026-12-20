import { Link } from 'react-router-dom'
import type { ElementEntry } from '@/types/element'
import styles from './ElementCell.module.css'

interface ElementCellProps {
  element: ElementEntry
}

export function ElementCell({ element }: ElementCellProps) {
  const position = { gridRow: element.period, gridColumn: element.group }

  if (element.status === 'planned') {
    return (
      <div
        className={`${styles.cell} ${styles.planned}`}
        data-category={element.category}
        style={position}
        aria-label={`${element.symbol}, undiscovered`}
      >
        <span className={styles.number}>{element.number}</span>
        <strong className={styles.symbol}>{element.symbol}</strong>
        <span className={styles.name}>undiscovered</span>
      </div>
    )
  }

  return (
    <Link
      className={styles.cell}
      data-category={element.category}
      style={position}
      to={`/e/${element.symbol}`}
      aria-label={`Open ${element.name}`}
    >
      <span className={styles.number}>{element.number}</span>
      <strong className={styles.symbol}>{element.symbol}</strong>
      <span className={styles.name}>{element.name}</span>
    </Link>
  )
}
