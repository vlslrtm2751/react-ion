import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <main className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>그런 원소는 없어요</h1>
      <p className={styles.lede}>
        주소를 다시 확인해 주세요. 주기율표에는 13개의 원소만 있습니다.
      </p>
      <Link className={styles.link} to="/">
        주기율표로 돌아가기
      </Link>
    </main>
  )
}
