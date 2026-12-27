import type { Route } from 'next'
import { ACCOUNT_DOMAINS, oneOf, type AccountDomain } from '@/shared/config'

// Разделы без номера хранятся как диапазон «10100–10930»; в адресе тире заменяется дефисом.
export function toSlug(number: string): string {
  return number.replaceAll('–', '-')
}

// Ключ счета в избранном и недавних; обратное к toSlug: в самих номерах дефисов нет.
export function toKey(domain: AccountDomain, slug: string): string {
  return `${domain}:${slug.replaceAll('-', '–')}`
}

// От общего к частному: справочник → план → счет.
export function planHref(domain: AccountDomain): Route {
  return `/accounts/${domain}` as Route
}

// Номер есть в нескольких планах, поэтому план тоже в адресе.
export function accountHref(domain: AccountDomain, number: string): Route {
  return `/accounts/${domain}/${toSlug(number)}` as Route
}

// Короткий адрес по одному номеру: /account/10100 открывает счет или предлагает выбрать план.
export function shortAccountHref(number: string): Route {
  return `/account/${toSlug(number)}` as Route
}

export interface CatalogLocation {
  domain?: AccountDomain
  slug?: string
}

// Обратно к accountHref: что открыто по адресу. null — страница не из справочника.
export function parseCatalogPath(pathname: string): CatalogLocation | null {
  const [root, domain, slug, ...rest] = pathname.split('/').filter(Boolean)
  if (root !== 'accounts' || rest.length > 0) return null
  if (!domain) return {}
  return oneOf(ACCOUNT_DOMAINS, domain) ? { domain, slug } : null
}
