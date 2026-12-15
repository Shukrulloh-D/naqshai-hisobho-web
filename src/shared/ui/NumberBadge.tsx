import { cx } from '@/shared/lib'
import styles from './NumberBadge.module.css'

/** Номер счета в зеленой «плашке»; strong — для разделов и заголовка карточки. */
export function NumberBadge({ number, strong = false }: { number: string; strong?: boolean }) {
  return <span className={cx(styles.badge, strong && styles.strong)}>{number}</span>
}
