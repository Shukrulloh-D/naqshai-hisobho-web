import type { ReactNode } from 'react'
import styles from './CenteredMessage.module.css'

/** Сообщение по центру пустой области: «ничего не найдено», ошибка загрузки и т.п. */
export function CenteredMessage({ children }: { children: ReactNode }) {
  return <div className={styles.message}>{children}</div>
}
