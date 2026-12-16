import type { Catalog } from '@/entities/account'
import type { AccountDomain } from '@/shared/config'
import { LANGUAGE_NAME, LANGUAGES, type Strings } from '@/shared/i18n'
import type { Table } from '@/shared/lib'

// План целиком в порядке документа: номер, родитель, уровень, названия на трех языках и описания.
export function planTable(catalog: Catalog, domain: AccountDomain, strings: Strings, withDescriptions: boolean): Table {
  const h = strings.exportHeaders
  const header = [
    h.number,
    h.parent,
    h.level,
    ...LANGUAGES.map((l) => `${h.name} (${LANGUAGE_NAME[l]})`),
    ...(withDescriptions ? LANGUAGES.map((l) => `${h.description} (${LANGUAGE_NAME[l]})`) : []),
  ]
  const rows = catalog.entries(domain).map(({ account, parent, depth }) => [
    account.number,
    parent?.account.number ?? '',
    depth + 1,
    ...LANGUAGES.map((l) => account.name[l]),
    ...(withDescriptions ? LANGUAGES.map((l) => account.description[l]) : []),
  ])
  return [header, ...rows]
}

export const COLUMN_WIDTHS = [14, 14, 8, 50, 50, 50, 80, 80, 80]
