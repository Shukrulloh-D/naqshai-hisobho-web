import type { Route } from 'next'
import type { AccountDomain } from '@/shared/config'

// Разделы без номера хранятся как диапазон «10100–10930»; в адресе тире заменяется дефисом.
export function toSlug(number: string): string {
  return number.replaceAll('–', '-')
}

export function accountHref(domain: AccountDomain, number: string): Route {
  return `/account/${domain}/${toSlug(number)}` as Route
}
