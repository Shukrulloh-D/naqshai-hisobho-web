import { usePathname } from 'next/navigation'
import type { Catalog } from '@/entities/account'
import { isAccountDomain } from '@/shared/config/domains'

/** Ключ счета, открытого справа (из адреса /account/{plan}/{номер}/), — чтобы подсветить строку. */
export function useSelectedKey(catalog: Catalog | null): string | null {
  const pathname = usePathname()
  const match = /^\/account\/([^/]+)\/([^/]+)/.exec(pathname)
  if (!match || !catalog) return null
  const [, domain, slug] = match
  if (!isAccountDomain(domain)) return null
  return catalog.findBySlug(domain, decodeURIComponent(slug!))?.account.key ?? null
}
