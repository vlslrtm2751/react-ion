import { Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { ElementLayout } from '@/components/element/ElementLayout'
import { getElement } from '@/registry'
import type { ElementEntry } from '@/types/element'
import { NotFoundPage } from './NotFoundPage'
import styles from './ElementPage.module.css'

// 미발견 모드: 실험 대신 학습 계획을 보여준다 (DESIGN.md 9장).
function LearningPlan({ element }: { element: ElementEntry }) {
  return (
    <section className={styles.plan}>
      <h2 className={styles.planTitle}>아직 발견하지 않은 원소예요</h2>
      <p className={styles.planLede}>
        {element.name} 폴더를 만들면 이 자리에 실험이 들어오고 주기율표에 불이
        켜집니다. 먼저 무엇을 만들지부터 정해 보세요.
      </p>

      <dl className={styles.approach}>
        <div className={styles.approachRow}>
          <dt className={styles.approachLabel}>직접 구현</dt>
          <dd className={styles.approachValue}>{element.approach.manual}</dd>
        </div>
        {element.approach.library ? (
          <div className={styles.approachRow}>
            <dt className={styles.approachLabel}>라이브러리</dt>
            <dd className={styles.approachValue}>{element.approach.library}</dd>
          </div>
        ) : null}
      </dl>

      <p className={styles.howTo}>
        시작하려면{' '}
        <code className={styles.path}>
          src/elements/{element.symbol}/index.tsx
        </code>
        를 만들고 실험 컴포넌트를 default로 내보내세요.
      </p>
    </section>
  )
}

export function ElementPage() {
  const { symbol } = useParams<{ symbol: string }>()
  const element = symbol ? getElement(symbol) : undefined

  if (!element) return <NotFoundPage />

  // lazy()는 레지스트리가 모듈 수준에서 한 번만 만든다 (7장).
  const { Experiment } = element

  return (
    <ElementLayout element={element}>
      {Experiment ? (
        <section className={styles.stage}>
          <Suspense
            fallback={<p className={styles.loading}>실험을 불러오는 중…</p>}
          >
            <Experiment />
          </Suspense>
        </section>
      ) : (
        <LearningPlan element={element} />
      )}
      {/* TODO(M3+): CodeBlock 코드 카드. ModeTabs·ParamSlider·Stage는 원소
          실험이 필요로 할 때 components/element에 추가한다 (10.2). */}
    </ElementLayout>
  )
}
