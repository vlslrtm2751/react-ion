import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CATEGORY_LABEL } from '@/elements/catalog'
import { sourceUrl } from '@/lib/repo'
import type { ElementEntry } from '@/types/element'
import { Checklist } from './Checklist'
import { ElementNav } from './ElementNav'
import { ElementTile } from './ElementTile'
import styles from './ElementLayout.module.css'

interface ElementLayoutProps {
  element: ElementEntry
  children: ReactNode
}

function ConceptChips({ label, items }: { label: string; items: string[] }) {
  return (
    <div className={styles.conceptGroup}>
      <p className={styles.conceptLabel}>{label}</p>
      <ul className={styles.chips}>
        {items.map((item) => (
          <li key={item} className={styles.chip}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * 원소 상세 화면의 틀 (DESIGN.md 10.2). 원소의 default export는 실험 카드
 * 내용만 렌더하고, 상단 바·타이틀·사이드·이전다음은 여기가 맡는다.
 */
export function ElementLayout({ element, children }: ElementLayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const category = CATEGORY_LABEL[element.category]
  const planned = element.status === 'planned'

  // 앱 안에서 들어왔으면 뒤로 가서 표의 필터 상태를 유지한다 (9장).
  const goBack = () => {
    if (location.key === 'default') navigate('/')
    else navigate(-1)
  }

  return (
    <main className={styles.page} data-category={element.category}>
      <div className={styles.topBar}>
        <button type="button" className={styles.back} onClick={goBack}>
          ← 주기율표
        </button>
        <span className={styles.breadcrumb}>
          react-ion / {element.period}주기 · {category} /{' '}
          {String(element.number).padStart(2, '0')}
        </span>
        <a
          className={styles.source}
          href={sourceUrl(element.symbol)}
          target="_blank"
          rel="noreferrer"
        >
          소스 보기 ↗
        </a>
      </div>

      <header className={styles.title}>
        <ElementTile
          symbol={element.symbol}
          category={element.category}
          planned={planned}
        />
        <div>
          <p className={styles.eyebrow}>
            {element.period}주기 · {category}
          </p>
          <h1 className={styles.heading}>
            {element.name} · {element.nameKo}
          </h1>
          <p className={styles.summary}>{element.summary}</p>
        </div>
      </header>

      <div className={styles.body}>
        <div className={styles.main}>{children}</div>

        <aside className={styles.aside}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>이 원소에서 배우는 것</h2>
            <ConceptChips label="React" items={element.concepts.react} />
            <ConceptChips
              label="애니메이션"
              items={element.concepts.animation}
            />
          </section>

          {element.keyPoint ? (
            <section className={`${styles.card} ${styles.keyPoint}`}>
              <h2 className={styles.cardTitle}>핵심 포인트</h2>
              <p className={styles.keyPointText}>{element.keyPoint}</p>
            </section>
          ) : null}

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>진행 체크리스트</h2>
            <Checklist element={element} />
          </section>
        </aside>
      </div>

      <ElementNav number={element.number} />
    </main>
  )
}
