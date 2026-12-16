// Для серверных компонентов: без хуков и 'use client'.
export { readCatalog } from './api/read-catalog'
export { accountHref, shortAccountHref } from './lib/slug'
export { toDetails } from './model/catalog'
export type { AccountDetails, AccountLink } from './model/types'
