import Link, { type LinkProps } from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '@/shared/lib'
import styles from './Button.module.css'

type Variant = 'tonal' | 'filled' | 'text'

const buttonClass = (variant: Variant, className?: string) => cx(styles.button, styles[variant], className)

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function Button({ variant = 'tonal', className, ...rest }: ButtonProps) {
  return <button type="button" className={buttonClass(variant, className)} {...rest} />
}

// Внешняя ссылка в виде кнопки.
export function ButtonLink({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClass('tonal', className)} {...rest} />
}

// Переход внутри сайта в виде кнопки.
export function ButtonNavLink<T extends string>({
  variant = 'tonal',
  className,
  children,
  ...rest
}: LinkProps<T> & { variant?: Variant; className?: string; children: ReactNode }) {
  return (
    <Link className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  )
}
