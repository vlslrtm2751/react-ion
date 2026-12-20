import type { ComponentType } from 'react'

export type ElementCategory = 'basics' | 'physics' | 'state' | 'signature'

export interface ElementMeta {
  symbol: string
  name: string
  number: number
  period: number
  group: number
  category: ElementCategory
  concepts: {
    react: string[]
    animation: string[]
  }
  status: 'done' | 'planned'
  load: () => Promise<{ default: ComponentType }>
}
