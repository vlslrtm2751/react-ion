import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { elements } from '@/registry'

const TrExperiment = lazy(() => import('@/elements/Tr/index'))

export function ElementPage() {
  const { symbol } = useParams<{ symbol: string }>()
  const element = elements.find(
    (candidate) => candidate.symbol.toLowerCase() === symbol?.toLowerCase(),
  )

  if (!element) {
    return (
      <main className="element-page">
        <Link className="back-link" to="/">
          ← Back to table
        </Link>
        <p>Element not found.</p>
      </main>
    )
  }

  if (element.status === 'planned') {
    return (
      <main className="element-page">
        <Link className="back-link" to="/">
          ← Back to table
        </Link>
        <p>Element not yet discovered.</p>
      </main>
    )
  }

  return (
    <main className="element-page">
      <Link className="back-link" to="/">
        ← Back to table
      </Link>
      <header className="element-header">
        <div className="element-heading-symbol">{element.symbol}</div>
        <div>
          <p className="eyebrow">Element {element.number}</p>
          <h1>{element.name}</h1>
          <div className="concepts">
            <section>
              <h2>React</h2>
              <p>{element.concepts.react.join(', ')}</p>
            </section>
            <section>
              <h2>Animation</h2>
              <p>{element.concepts.animation.join(', ')}</p>
            </section>
          </div>
        </div>
      </header>
      <section className="experiment-stage">
        <Suspense fallback={<p>Loading experiment…</p>}>
          {element.symbol === 'Tr' ? <TrExperiment /> : null}
        </Suspense>
      </section>
    </main>
  )
}
