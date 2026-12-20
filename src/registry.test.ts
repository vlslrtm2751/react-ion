import { describe, expect, it } from 'vitest'
import { elements } from '@/registry'

describe('원소 레지스트리 정합성', () => {
  it('원자번호가 1부터 빠짐없이 연속한다', () => {
    const numbers = elements
      .map((element) => element.number)
      .sort((a, b) => a - b)

    expect(numbers).toEqual(numbers.map((_, index) => index + 1))
  })

  it('기호가 중복되지 않는다', () => {
    const symbols = elements.map((element) => element.symbol)

    expect(new Set(symbols).size).toBe(symbols.length)
  })

  it('주기·족 좌표가 중복되지 않는다', () => {
    const cells = elements.map(
      (element) => `${element.period}-${element.group}`,
    )

    expect(new Set(cells).size).toBe(cells.length)
  })
})
