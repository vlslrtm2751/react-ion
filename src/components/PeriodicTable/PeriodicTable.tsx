import { ElementCell } from '@/components/ElementCell/ElementCell'
import { elements } from '@/registry'
import styles from './PeriodicTable.module.css'

export function PeriodicTable() {
  // TODO(M2): 검색·카테고리 필터·즐겨찾기 토글은 URL 쿼리와 스토어가 생긴 뒤에.
  return (
    <div className={styles.table} aria-label="React interaction experiments">
      {elements.map((element) => (
        <ElementCell key={element.symbol} element={element} />
      ))}
    </div>
  )
}
