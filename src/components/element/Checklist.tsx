import { checklistFor } from '@/elements/catalog'
import type { ElementEntry } from '@/types/element'
import styles from './Checklist.module.css'

interface ChecklistProps {
  element: ElementEntry
}

// TODO(M2): progress 스토어(8.3)를 붙여 체크 가능한 목록으로 바꾼다.
// 지금은 읽기 전용 — 미발견 페이지의 학습 계획에서도 같은 목록을 쓴다 (9장).
export function Checklist({ element }: ChecklistProps) {
  return (
    <ul className={styles.list}>
      {checklistFor(element).map((item) => (
        <li key={item} className={styles.item}>
          <span className={styles.box} />
          {item}
        </li>
      ))}
    </ul>
  )
}
