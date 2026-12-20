import { CATEGORY_LABEL } from '@/elements/catalog'
import { elements } from '@/registry'
import type { ElementCategory } from '@/types/element'
import { ElementCell } from './ElementCell'
import styles from './PeriodicTable.module.css'

// 카테고리 = 주기 (DESIGN.md 6장). 라벨 열은 카탈로그에서 그대로 끌어온다.
const periods = [...new Set(elements.map((element) => element.period))].sort(
  (a, b) => a - b,
)

const categoryOfPeriod = new Map<number, ElementCategory>(
  elements.map((element) => [element.period, element.category]),
)

export function PeriodicTable() {
  // TODO(M2): 검색·카테고리 필터·즐겨찾기 토글(TableToolbar)은 URL 쿼리와
  // 스토어가 생긴 뒤에. 필터에 안 맞는 셀은 숨기지 않고 흐리게 둔다 (8.2).
  return (
    <div className={styles.table} role="group" aria-label="원소 주기율표">
      {periods.map((period) => {
        const category = categoryOfPeriod.get(period)
        return (
          <div
            key={`period-${period}`}
            className={styles.periodLabel}
            style={{ gridRow: period, gridColumn: 1 }}
            data-category={category}
            aria-hidden="true"
          >
            <span className={styles.periodNumber}>{period}주기</span>
            <span className={styles.periodCategory}>
              {category ? CATEGORY_LABEL[category] : null}
            </span>
          </div>
        )
      })}
      {elements.map((element) => (
        <ElementCell key={element.symbol} element={element} />
      ))}
    </div>
  )
}
