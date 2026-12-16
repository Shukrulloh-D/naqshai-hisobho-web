import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '@/shared/lib'
import styles from './Chip.module.css'

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean
  variant?: 'outline' | 'filled'
  icon?: ReactNode
}

export function Chip({ selected, variant = 'outline', icon, className, children, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cx(styles.chip, selected && styles.selected, variant === 'filled' && styles.filled, className)}
      {...rest}
    >
      {icon}
      <span className={styles.label}>{children}</span>
    </button>
  )
}

// wrap — переносить всегда (в формах), иначе на телефоне лента прокручивается пальцем.
export function ChipRow({ children, label, wrap }: { children: ReactNode; label?: string; wrap?: boolean }) {
  return (
    <div className={cx(styles.row, wrap && styles.wrap)} role="group" aria-label={label}>
      {children}
    </div>
  )
}
