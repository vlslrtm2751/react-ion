import { Legend } from '@/components/table/Legend'
import { PeriodicTable } from '@/components/table/PeriodicTable'
import { ProgressMeter } from '@/components/table/ProgressMeter'
import { discoveredCount, elements } from '@/registry'
import styles from './TablePage.module.css'

export function TablePage() {
  // TODO(M2): AppHeader(모션 속도 슬라이더·모션 줄이기 토글), TableToolbar
  // (검색·카테고리 칩·즐겨찾기), ElementPreview 패널은 8장 스토어와
  // useTableQuery가 생긴 뒤에 붙인다 (10.1).
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Periodic table of React interactions</p>
        <h1 className={styles.title}>
          원소를 하나씩 발견하며 React 인터랙션을 익혀요
        </h1>
        <p className={styles.lede}>
          원소 하나가 React 개념 하나와 애니메이션 기법 하나입니다. 직접 구현해
          보고, 같은 동작을 라이브러리로 다시 만들어 비교합니다.
        </p>
        <ProgressMeter discovered={discoveredCount} total={elements.length} />
      </header>
      <PeriodicTable />
      <Legend />
    </main>
  )
}
