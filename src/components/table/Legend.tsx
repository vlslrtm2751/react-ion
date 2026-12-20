import { CATEGORY_LABEL } from '@/elements/catalog'
import type { ElementCategory } from '@/types/element'
import styles from './Legend.module.css'

const categories = Object.keys(CATEGORY_LABEL) as ElementCategory[]

export function Legend() {
  return (
    <ul className={styles.legend} aria-label="카테고리 범례">
      {categories.map((category) => (
        <li key={category} className={styles.item} data-category={category}>
          <span className={styles.swatch} />
          {CATEGORY_LABEL[category]}
        </li>
      ))}
      <li className={styles.item}>
        <span className={`${styles.swatch} ${styles.plannedSwatch}`} />
        미발견
      </li>
    </ul>
  )
}
