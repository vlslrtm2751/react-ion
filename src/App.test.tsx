import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '@/App'
import { catalog } from '@/elements/catalog'
import { elements } from '@/registry'

const renderAt = (path: string, state?: unknown) =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={[{ pathname: path, state }]}>
      <App />
    </MemoryRouter>,
  )

describe('화면', () => {
  it('주기율표에 원소 13개가 모두 나온다', () => {
    const html = renderAt('/')

    for (const spec of catalog) {
      expect(html).toContain(spec.symbol)
      expect(html).toContain(spec.nameKo)
    }
  })

  it('미발견 원소 수만큼 미발견 표시가 나온다', () => {
    const html = renderAt('/')
    const planned = elements.filter((entry) => entry.status === 'planned')

    // 텍스트 노드만 센다. aria-label 안의 "미발견"은 속성이라 걸리지 않는다.
    expect(html.match(/>미발견</g) ?? []).toHaveLength(
      planned.length + 1, // 셀마다 하나 + 범례 하나
    )
  })

  it('발견한 원소는 실험 영역을 렌더한다', () => {
    const html = renderAt('/e/Tr')

    expect(html).toContain('Transition')
    expect(html).not.toContain('아직 발견하지 않은 원소')
  })

  it('미발견 원소는 학습 계획을 렌더한다', () => {
    const html = renderAt('/e/Au')

    expect(html).toContain('아직 발견하지 않은 원소')
    expect(html).toContain('src/elements/Au/index.tsx')
  })

  it('기호 대소문자를 가리지 않는다', () => {
    expect(renderAt('/e/tr')).toContain('Transition')
    expect(renderAt('/e/TR')).toContain('Transition')
  })

  it('없는 기호와 없는 경로는 404를 렌더한다', () => {
    expect(renderAt('/e/zz')).toContain('그런 원소는 없어요')
    expect(renderAt('/없는경로')).toContain('그런 원소는 없어요')
  })

  it('표를 거치지 않고 들어왔으면 주기율표 링크로 돌아간다', () => {
    // 원소 카드를 타고 넘어온 경우에도 뒤로 가기는 앞 원소로 가면 안 된다.
    const html = renderAt('/e/Kf')

    expect(html).toContain('href="/"')
  })

  it('표에서 들어왔으면 뒤로 가기로 표의 상태를 유지한다', () => {
    const html = renderAt('/e/Kf', { fromTable: true })

    expect(html).toContain('주기율표</button>')
    expect(html).not.toContain('href="/"')
  })

  it('미발견 원소의 소스 보기는 없는 폴더를 가리키지 않는다', () => {
    const html = renderAt('/e/Au')

    expect(html).not.toContain('tree/main/src/elements/Au')
    expect(html).toContain('tree/main/src/elements"')
  })

  it('발견한 원소의 소스 보기는 그 원소 폴더를 가리킨다', () => {
    expect(renderAt('/e/Tr')).toContain('tree/main/src/elements/Tr')
  })

  it('첫 원소에는 이전 카드가, 마지막 원소에는 다음 카드가 없다', () => {
    expect(renderAt('/e/Tr')).not.toContain('>이전<')
    expect(renderAt('/e/Tr')).toContain('>다음<')
    expect(renderAt('/e/Au')).toContain('>이전<')
    expect(renderAt('/e/Au')).not.toContain('>다음<')
  })
})
