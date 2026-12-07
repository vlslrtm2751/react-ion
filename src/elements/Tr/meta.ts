import type { ElementMeta } from '@/types/element'

// TODO: Motion can be used for future variants; Tr intentionally uses CSS only.
export const TrMeta: ElementMeta = {
  symbol: 'Tr',
  name: 'Transition',
  number: 1,
  period: 1,
  group: 1,
  category: 'basics',
  concepts: {
    react: ['useState'],
    animation: ['CSS transition'],
  },
  status: 'done',
  load: () => import('./index'),
}
