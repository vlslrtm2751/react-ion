import { PeriodicTable } from '@/components/PeriodicTable/PeriodicTable'

export function TablePage() {
  return (
    <main className="table-page">
      <header className="page-heading">
        <p className="eyebrow">periodic table</p>
        <h1>react-ion</h1>
      </header>
      <PeriodicTable />
    </main>
  )
}
