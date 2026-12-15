import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cx } from '@/shared/lib'
import styles from './Button.module.css'

export function Button({ className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cx(styles.button, className)} {...rest} />
}

export function ButtonLink({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cx(styles.button, className)} {...rest} />
}
