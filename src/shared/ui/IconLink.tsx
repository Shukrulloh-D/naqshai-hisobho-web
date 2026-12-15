import Link, { type LinkProps } from 'next/link'
import { cx } from '@/shared/lib'
import { Icon, type IconName } from './Icon'
import styles from './IconButton.module.css'

interface IconLinkProps<T extends string> extends LinkProps<T> {
  icon: IconName
  label: string
  className?: string
}

/** Ссылка в виде круглой кнопки с иконкой (назад, настройки). */
export function IconLink<T extends string>({ icon, label, className, ...rest }: IconLinkProps<T>) {
  return (
    <Link aria-label={label} title={label} className={cx(styles.button, className)} {...rest}>
      <Icon name={icon} />
    </Link>
  )
}
