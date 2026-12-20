import styles from './ProgressMeter.module.css'

interface ProgressMeterProps {
  discovered: number
  total: number
}

/**
 * 발견한 원소 수 막대 (DESIGN.md 10.1). 레지스트리에서 나오는 값이라
 * 스토어가 필요 없다 — 체크리스트 진행도(8.3 progress 스토어)와는 다른 지표다.
 */
export function ProgressMeter({ discovered, total }: ProgressMeterProps) {
  const percent = total === 0 ? 0 : Math.round((discovered / total) * 100)

  return (
    <div className={styles.meter}>
      <p className={styles.label}>
        <span>발견한 원소</span>
        <span className={styles.count}>
          {discovered} / {total}
        </span>
      </p>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={discovered}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`발견한 원소 ${discovered} / ${total}`}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
