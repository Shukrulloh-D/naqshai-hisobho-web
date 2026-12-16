import type { Route } from 'next'
import type { AccountDomain } from '@/shared/config'

// Разделы без номера хранятся как диапазон «10100–10930»; в адресе тире заменяется дефисом.
export function toSlug(number: string): string {
  return number.replaceAll('–', '-')
}

// Полный адрес карточки: номер есть в нескольких планах, поэтому план тоже в адресе.
export function accountHref(domain: AccountDomain, number: string): Route {
  return `/account/${toSlug(number)}/${domain}` as Route
}

// Короткий адрес по одному номеру: /account/10100 открывает счет или предлагает выбрать план.
export function shortAccountHref(number: string): Route {
  return `/account/${toSlug(number)}` as Route
}
