import type { ButtonHTMLAttributes } from 'react'
import { cx } from '@/shared/lib'
import { Icon, type IconName } from './Icon'
import styles from './IconButton.module.css'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName
  /** Текст для скринридеров и всплывающей подсказки. */
  label: string
}

export function IconButton({ icon, label, className, ...rest }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} title={label} className={cx(styles.button, className)} {...rest}>
      <Icon name={icon} />
    </button>
  )
}
