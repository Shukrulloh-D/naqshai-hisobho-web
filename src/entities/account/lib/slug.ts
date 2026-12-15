import type { Route } from 'next'
import type { AccountDomain } from '@/shared/config/domains'

/** Ключ счета: `credit:10101`. */
export function accountKey(domain: AccountDomain, number: string): string {
  return `${domain}:${number}`
}

/**
 * Номер счета для адреса страницы. У разделов без номера вместо него диапазон
 * с длинным тире (`10100–10930`) — в URL он заменяется обычным дефисом.
 */
export function numberToSlug(number: string): string {
  return number.replaceAll('–', '-')
}

/** Адрес страницы счета (слэш в конце Next добавит сам — trailingSlash в next.config). */
export function accountHref(domain: AccountDomain, number: string): Route {
  return `/account/${domain}/${numberToSlug(number)}` as Route
}
