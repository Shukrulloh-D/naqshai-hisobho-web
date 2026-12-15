'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { AccountListPanel } from '@/widgets/account-list'
import styles from './CatalogLayout.module.css'

/**
 * Две панели: список слева, карточка счета справа. Layout не пересоздается при переходах,
 * поэтому список сохраняет поиск и прокрутку. На узком экране видна одна панель:
 * на главной — список, на странице счета — карточка (список скрыт, но не размонтирован).
 */
export function CatalogLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const detailOpen = pathname.startsWith('/account/')
  return (
    <div className={styles.shell} data-detail={detailOpen || undefined}>
      <aside className={styles.list}>
        <AccountListPanel />
      </aside>
      {/* key: новая страница счета открывается с начала, а не с прокрутки предыдущей. */}
      <main key={pathname} className={styles.detail}>
        {children}
      </main>
    </div>
  )
}
