import type { ElementCategory } from '@/types/element'
import styles from './ElementTile.module.css'

interface ElementTileProps {
  symbol: string
  category: ElementCategory
  size?: 'lg' | 'sm'
  planned?: boolean
}

export function ElementTile({
  symbol,
  category,
  size = 'lg',
  planned = false,
}: ElementTileProps) {
  const classNames = [styles.tile, styles[size]]
  if (planned) classNames.push(styles.planned)

  return (
    <div
      className={classNames.join(' ')}
      data-category={category}
      aria-hidden="true"
    >
      {symbol}
    </div>
  )
}
