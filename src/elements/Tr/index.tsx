import { useState } from 'react'
import styles from './Tr.module.css'

export default function Tr() {
  const [active, setActive] = useState(false)

  return (
    <div className={styles.experiment}>
      <button
        type="button"
        className={styles.button}
        onClick={() => setActive((current) => !current)}
      >
        {active ? 'Reset transition' : 'Run transition'}
      </button>
      <div className={active ? `${styles.box} ${styles.active}` : styles.box} />
    </div>
  )
}
