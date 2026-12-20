import { Link } from 'react-router-dom'
import { getNeighbors } from '@/registry'
import type { ElementEntry } from '@/types/element'
import { ElementTile } from './ElementTile'
import styles from './ElementNav.module.css'

interface ElementNavProps {
  number: number
}

interface NavCardProps {
  element: ElementEntry
  direction: 'prev' | 'next'
}

function NavCard({ element, direction }: NavCardProps) {
  const isNext = direction === 'next'

  return (
    <Link
      className={isNext ? `${styles.card} ${styles.next}` : styles.card}
      to={`/e/${element.symbol}`}
      aria-label={`${isNext ? '다음' : '이전'} 원소 ${element.symbol} ${element.name}`}
    >
      <ElementTile
        symbol={element.symbol}
        category={element.category}
        size="sm"
        planned={element.status === 'planned'}
      />
      <span className={styles.body}>
        <span className={styles.direction}>{isNext ? '다음' : '이전'}</span>
        <span className={styles.name}>
          {element.name} · {element.nameKo}
        </span>
      </span>
    </Link>
  )
}

// 번호 순으로 이전/다음. 미발견 원소도 포함한다 (DESIGN.md 10.2).
export function ElementNav({ number }: ElementNavProps) {
  const { prev, next } = getNeighbors(number)

  if (!prev && !next) return null

  return (
    <nav className={styles.nav} aria-label="원소 이동">
      {prev ? <NavCard element={prev} direction="prev" /> : null}
      {next ? <NavCard element={next} direction="next" /> : null}
    </nav>
  )
}
