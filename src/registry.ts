import type { ElementMeta } from '@/types/element'
import { TrMeta } from '@/elements/Tr/meta'

// TODO: Add future elements to this single registry.
// TODO: Zustand stores can be added later for shared element state.
const planned = (
  symbol: string,
  name: string,
  number: number,
  period: number,
  group: number,
  category: ElementMeta['category'],
  react: string[],
  animation: string[],
): ElementMeta => ({
  symbol,
  name,
  number,
  period,
  group,
  category,
  concepts: { react, animation },
  status: 'planned',
  // TODO: Replace this placeholder with an import for the element page.
  load: () => Promise.resolve({ default: () => null }),
})

export const elements: ElementMeta[] = [
  TrMeta,
  planned('Kf', 'Keyframes', 2, 1, 2, 'basics', ['effects'], ['keyframes']),
  planned(
    'Io',
    'Interaction',
    3,
    1,
    3,
    'basics',
    ['events'],
    ['input feedback'],
  ),
  planned('Rf', 'Reflow', 4, 2, 1, 'physics', ['state'], ['spring']),
  planned('Sp', 'Spring', 5, 2, 2, 'physics', ['memo'], ['physics']),
  planned('Mg', 'Magnet', 6, 2, 3, 'physics', ['events'], ['pointer']),
  planned('Dr', 'Drag', 7, 2, 4, 'physics', ['state'], ['drag']),
  planned(
    'Ls',
    'Local State',
    8,
    3,
    1,
    'state',
    ['useState'],
    ['state transition'],
  ),
  planned('Fl', 'Flux', 9, 3, 2, 'state', ['context'], ['shared motion']),
  planned(
    'Pt',
    'Patterns',
    10,
    3,
    3,
    'state',
    ['custom hooks'],
    ['composition'],
  ),
  planned(
    'Rx',
    'Signature',
    11,
    4,
    1,
    'signature',
    ['composition'],
    ['signature motion'],
  ),
]
