import { PeriodicTable } from '@/components/PeriodicTable/PeriodicTable'
import styles from './TablePage.module.css'

export function TablePage() {
  return (
    <main className={styles.page}>
      <header className={styles.heading}>
        <p className={styles.eyebrow}>periodic table</p>
        <h1 className={styles.title}>react-ion</h1>
      </header>
      <PeriodicTable />
    </main>
  )
}
