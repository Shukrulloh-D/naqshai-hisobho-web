'use client'

import type { Route } from 'next'
import Link from 'next/link'
import type { ComponentProps } from 'react'
import { openInCatalog } from '../lib/open-in-catalog'

type CatalogLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'onNavigate'> & { href: Route }

// Ссылка внутри справочника. Это обычный <a>: Ctrl+клик, «открыть в новой вкладке» и поисковики работают.
export function CatalogLink({ href, replace, ...rest }: CatalogLinkProps) {
  return (
    <Link
      href={href}
      replace={replace}
      prefetch={false}
      scroll={false}
      onNavigate={(event) => {
        if (openInCatalog(href, { replace })) event.preventDefault()
      }}
      {...rest}
    />
  )
}
