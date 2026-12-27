'use client'

import { useParams, usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { parseCatalogPath, toDetails, toPlan, useCatalog, type CatalogLocation } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { useHydrated } from '@/shared/lib/react'
import { CenteredMessage, Spinner } from '@/shared/ui'
import { AccountDetails, PlanOverview } from '@/widgets/account-details'
import { AccountListPanel } from '@/widgets/account-list'
import styles from './CatalogLayout.module.css'
import { useAccountKeys } from './use-account-keys'

// Layout не пересоздается при переходах, поэтому список помнит поиск и прокрутку.
export function CatalogLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const hydrated = useHydrated()
  const params = useParams<{ domain?: string; number?: string }>()

  // rendered — что прислал Next.js в children, shown — что в адресной строке. Они расходятся после
  // openInCatalog и когда офлайн вместо страницы счета service worker отдал общую страницу справочника.
  const rendered = { domain: params.domain, slug: params.number }
  const shown = (hydrated && parseCatalogPath(pathname)) || rendered
  useAccountKeys(shown as CatalogLocation)
  const same = shown.domain === rendered.domain && shown.slug === rendered.slug

  return (
    <div className={styles.layout} data-account-open={shown.slug ? '' : undefined}>
      <aside className={styles.list}>
        <AccountListPanel />
      </aside>
      {/* key: каждая карточка открывается с начала, а не с прокрутки предыдущей */}
      <main key={pathname} className={styles.details}>
        {same ? children : <CatalogView {...(shown as CatalogLocation)} />}
      </main>
    </div>
  )
}

// То же, что страницы app/(catalog)/accounts, но из справочника в памяти.
function CatalogView({ domain, slug }: CatalogLocation) {
  const { catalog, status } = useCatalog()
  const { strings } = useStrings()

  if (!catalog) {
    return <CenteredMessage>{status === 'error' ? strings.loadError : <Spinner label={strings.loading} />}</CenteredMessage>
  }
  if (!domain) return null
  if (!slug) return <PlanOverview plan={toPlan(catalog, domain)} />
  const entry = catalog.findBySlug(domain, slug)
  return entry ? <AccountDetails account={toDetails(entry, catalog)} /> : <CenteredMessage>{strings.notFound}</CenteredMessage>
}
