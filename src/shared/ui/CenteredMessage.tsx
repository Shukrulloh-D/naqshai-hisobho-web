import type { ReactNode } from 'react'
import { cx } from '@/shared/lib'
import styles from './CenteredMessage.module.css'

export function CenteredMessage({ children, fill = false }: { children: ReactNode; fill?: boolean }) {
  return <div className={cx(styles.message, fill && styles.fill)}>{children}</div>
}
