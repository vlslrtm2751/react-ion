import { describe, expect, it } from 'vitest'
import { catalog } from '@/elements/catalog'
import { discoveredCount, elements, getElement, getNeighbors } from '@/registry'
import type { ElementCategory } from '@/types/element'

// DESIGN.md 6장 표의 13개 원소. 카탈로그가 기획과 어긋나면 여기서 잡는다.
const EXPECTED_SYMBOLS = [
  'Tr',
  'Kf',
  'Io',
  'Rf',
  'Sp',
  'Mg',
  'Dr',
  'Ls',
  'Fl',
  'Pt',
  'Rx',
  'Th',
  'Au',
]

// 카테고리 = 주기 (DESIGN.md 6장).
const CATEGORY_BY_PERIOD: Record<number, ElementCategory> = {
  1: 'basics',
  2: 'physics',
  3: 'state',
  4: 'signature',
}

// registry.ts와 같은 패턴. 폴더가 생기면 자동으로 발견 처리된다 (7장).
const experimentFolders = Object.keys(
  import.meta.glob('./elements/*/index.tsx'),
).map((path) => path.split('/')[2])

describe('카탈로그 정합성', () => {
  it('원소가 13개다', () => {
    expect(catalog).toHaveLength(13)
  })

  it('원자번호 1~13이 빠짐없이 한 번씩 있다', () => {
    const numbers = catalog.map((spec) => spec.number).sort((a, b) => a - b)

    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])
  })

  it('기호가 중복되지 않는다', () => {
    const symbols = catalog.map((spec) => spec.symbol)

    expect(new Set(symbols).size).toBe(symbols.length)
  })

  it('주기·족 좌표가 중복되지 않는다', () => {
    const cells = catalog.map((spec) => `${spec.period}-${spec.group}`)

    expect(new Set(cells).size).toBe(cells.length)
  })

  it('6장 표의 기호를 번호 순서대로 담고 있다', () => {
    const symbols = [...catalog]
      .sort((a, b) => a.number - b.number)
      .map((spec) => spec.symbol)

    expect(symbols).toEqual(EXPECTED_SYMBOLS)
  })

  it('카테고리가 주기와 일치한다', () => {
    for (const spec of catalog) {
      expect(spec.category).toBe(CATEGORY_BY_PERIOD[spec.period])
    }
  })

  it('모든 원소가 React 개념과 애니메이션 기법을 하나 이상 가진다', () => {
    for (const spec of catalog) {
      expect(spec.concepts.react.length).toBeGreaterThan(0)
      expect(spec.concepts.animation.length).toBeGreaterThan(0)
      expect(spec.approach.manual).not.toBe('')
    }
  })
})

describe('레지스트리', () => {
  it('원소 폴더 이름이 모두 카탈로그에 있다', () => {
    const symbols = new Set(catalog.map((spec) => spec.symbol))

    for (const folder of experimentFolders) {
      expect(symbols).toContain(folder)
    }
  })

  it('폴더가 있는 원소는 done이고 Experiment를 가진다', () => {
    for (const folder of experimentFolders) {
      const entry = getElement(folder)

      expect(entry?.status).toBe('done')
      expect(entry?.Experiment).toBeDefined()
    }
  })

  it('폴더가 없는 원소는 planned이고 Experiment가 없다', () => {
    const planned = elements.filter(
      (entry) => !experimentFolders.includes(entry.symbol),
    )

    expect(planned.length).toBeGreaterThan(0)
    for (const entry of planned) {
      expect(entry.status).toBe('planned')
      expect(entry.Experiment).toBeUndefined()
    }
  })

  it('discoveredCount가 done 개수와 같다', () => {
    const done = elements.filter((entry) => entry.status === 'done')

    expect(discoveredCount).toBe(done.length)
  })

  it('getElement는 대소문자를 무시한다', () => {
    expect(getElement('tr')?.symbol).toBe('Tr')
    expect(getElement('TR')?.symbol).toBe('Tr')
  })

  it('getElement는 없는 기호에 undefined를 돌려준다', () => {
    expect(getElement('zz')).toBeUndefined()
  })

  it('getNeighbors는 첫 원소의 prev를 비운다', () => {
    const { prev, next } = getNeighbors(1)

    expect(prev).toBeUndefined()
    expect(next?.number).toBe(2)
  })

  it('getNeighbors는 마지막 원소의 next를 비운다', () => {
    const { prev, next } = getNeighbors(13)

    expect(prev?.number).toBe(12)
    expect(next).toBeUndefined()
  })
})
