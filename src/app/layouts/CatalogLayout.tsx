'use client'

import { useParams, usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { AccountListPanel } from '@/widgets/account-list'
import styles from './CatalogLayout.module.css'

// Layout не пересоздается при переходах, поэтому список помнит поиск и прокрутку.
export function CatalogLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { number } = useParams<{ number?: string }>()

  return (
    <div className={styles.layout} data-account-open={number ? '' : undefined}>
      <aside className={styles.list}>
        <AccountListPanel />
      </aside>
      {/* key: каждая карточка открывается с начала, а не с прокрутки предыдущей */}
      <main key={pathname} className={styles.details}>
        {children}
      </main>
    </div>
  )
}
