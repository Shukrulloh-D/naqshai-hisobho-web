import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cx } from '@/shared/lib'
import styles from './Button.module.css'

/** Тональная кнопка Material 3 (FilledTonalButton). */
export function Button({ className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cx(styles.button, className)} {...rest} />
}

/** Ссылка, оформленная как кнопка. */
export function ButtonLink({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cx(styles.button, className)} {...rest} />
}
