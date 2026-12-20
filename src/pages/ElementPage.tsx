import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { elements } from '@/registry'
import styles from './ElementPage.module.css'

const TrExperiment = lazy(() => import('@/elements/Tr/index'))

export function ElementPage() {
  const { symbol } = useParams<{ symbol: string }>()
  const element = elements.find(
    (candidate) => candidate.symbol.toLowerCase() === symbol?.toLowerCase(),
  )

  if (!element) {
    return (
      <main className={styles.page}>
        <Link className={styles.backLink} to="/">
          ← Back to table
        </Link>
        <p>Element not found.</p>
      </main>
    )
  }

  if (element.status === 'planned') {
    return (
      <main className={styles.page}>
        <Link className={styles.backLink} to="/">
          ← Back to table
        </Link>
        <p>Element not yet discovered.</p>
      </main>
    )
  }

  return (
    <main className={styles.page} data-category={element.category}>
      <Link className={styles.backLink} to="/">
        ← Back to table
      </Link>
      <header className={styles.header}>
        <div className={styles.tile}>{element.symbol}</div>
        <div>
          <p className={styles.eyebrow}>Element {element.number}</p>
          <h1 className={styles.title}>{element.name}</h1>
          <div className={styles.concepts}>
            <section>
              <h2 className={styles.conceptLabel}>React</h2>
              <p className={styles.conceptValue}>
                {element.concepts.react.join(', ')}
              </p>
            </section>
            <section>
              <h2 className={styles.conceptLabel}>Animation</h2>
              <p className={styles.conceptValue}>
                {element.concepts.animation.join(', ')}
              </p>
            </section>
          </div>
        </div>
      </header>
      <section className={styles.stage}>
        <Suspense fallback={<p>Loading experiment…</p>}>
          {element.symbol === 'Tr' ? <TrExperiment /> : null}
        </Suspense>
      </section>
    </main>
  )
}
