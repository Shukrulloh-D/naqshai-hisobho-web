import type { ReactNode } from 'react'
import { cx } from '@/shared/lib'
import styles from './Card.module.css'

/** Карточка-раздел с заголовком зеленым цветом (как Section в Android-версии). */
export function Card({ title, children, className }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx(styles.card, className)}>
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </section>
  )
}
