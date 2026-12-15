import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '@/shared/lib'
import styles from './Chip.module.css'

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean
  /** filled — выбранный чип заливается основным цветом (переключатель плана). */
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

/** Горизонтальная лента чипов с прокруткой — помещается при любой ширине и размере шрифта. */
export function ChipRow({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className={styles.row} role="group" aria-label={label}>
      {children}
    </div>
  )
}
