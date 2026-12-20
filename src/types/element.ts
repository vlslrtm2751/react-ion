import type { ComponentType, LazyExoticComponent } from 'react'

export type ElementCategory = 'basics' | 'physics' | 'state' | 'signature'

export interface ElementSpec {
  number: number // 원자번호 1~13, 표시 순서와 이전/다음 기준
  symbol: string // 'Sp'. 원소 폴더 이름과 정확히 같아야 한다
  name: string // 'Spring'
  nameKo: string // '스프링'
  summary: string // 상세 페이지 설명 한두 문장
  period: number // 행 1~4
  group: number // 열 1~4
  category: ElementCategory
  concepts: {
    react: string[]
    animation: string[]
  }
  approach: {
    manual: string // 직접 구현 방식
    library?: string // 라이브러리 버전 (없으면 직접 구현만)
  }
  keyPoint?: string // 상세 페이지 "핵심 포인트" 카드
  checklist?: string[] // 공통 항목 외 추가 체크리스트
}

export interface ExperimentModule {
  default: ComponentType
}

export interface ElementEntry extends ElementSpec {
  status: 'done' | 'planned'
  Experiment?: LazyExoticComponent<ComponentType>
}
