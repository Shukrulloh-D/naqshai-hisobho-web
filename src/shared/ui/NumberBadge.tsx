import { cx } from '@/shared/lib'
import styles from './NumberBadge.module.css'

export function NumberBadge({ number, strong = false }: { number: string; strong?: boolean }) {
  return <span className={cx(styles.badge, strong && styles.strong)}>{number}</span>
}
