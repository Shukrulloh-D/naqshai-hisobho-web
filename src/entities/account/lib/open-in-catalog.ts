import type { Route } from 'next'
import { isCatalogReady } from '../model/catalog-store'
import { parseCatalogPath } from './slug'

// Справочник уже в памяти, поэтому внутри него страницу с сервера можно не ждать: меняем только адрес,
// а карточку рисует CatalogLayout. Так переходы мгновенные и работают без интернета.
// Next.js следит за history.pushState, и usePathname видит новый адрес.
export function openInCatalog(href: Route, { replace = false } = {}): boolean {
  if (!isCatalogReady() || !parseCatalogPath(location.pathname) || !parseCatalogPath(href)) return false
  const url = `${href}/`
  if (replace) history.replaceState(null, '', url)
  else history.pushState(null, '', url)
  return true
}
