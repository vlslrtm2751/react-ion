import { Link } from 'react-router-dom'
import { CATEGORY_LABEL } from '@/elements/catalog'
import type { ElementEntry } from '@/types/element'
import styles from './ElementCell.module.css'

interface ElementCellProps {
  element: ElementEntry
}

export function ElementCell({ element }: ElementCellProps) {
  const planned = element.status === 'planned'
  const category = CATEGORY_LABEL[element.category]
  const label = planned
    ? `${element.symbol} ${element.name} · ${element.nameKo}, 미발견. ${element.period}주기 ${category}. 학습 계획 보기`
    : `${element.symbol} ${element.name} · ${element.nameKo}. ${element.period}주기 ${category}. 실험 열기`

  // 미발견 원소도 상세로 들어간다 — 학습 계획을 보여주는 미발견 모드 (DESIGN.md 9장).
  return (
    <Link
      className={planned ? `${styles.cell} ${styles.planned}` : styles.cell}
      data-category={element.category}
      style={{ gridRow: element.period, gridColumn: element.group + 1 }}
      to={`/e/${element.symbol}`}
      // 상세에서 "주기율표"를 누르면 표의 상태 그대로 돌아오게 한다 (9장).
      state={{ fromTable: true }}
      aria-label={label}
    >
      {/* TODO(M2): 즐겨찾기 별은 favorites 스토어가 생긴 뒤에 (8.3). */}
      <span className={styles.number}>{element.number}</span>
      <strong className={styles.symbol}>{element.symbol}</strong>
      {planned ? (
        <span className={styles.plannedMark}>미발견</span>
      ) : (
        <>
          <span className={styles.name}>{element.name}</span>
          <span className={styles.nameKo}>{element.nameKo}</span>
        </>
      )}
    </Link>
  )
}
