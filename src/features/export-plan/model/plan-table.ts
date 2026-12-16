import type { Entry } from '@/entities/account'
import { LANGUAGE_NAME, LANGUAGES, type Strings } from '@/shared/i18n'
import type { Table } from '@/shared/lib'

interface TableOptions {
  withDescriptions: boolean
  // Первая колонка «План» — когда в одном CSV несколько планов.
  withPlan?: boolean
}

// Счета в порядке документа: номер, родитель, уровень, названия на трех языках и описания.
export function planTable(entries: Entry[], strings: Strings, { withDescriptions, withPlan = false }: TableOptions): Table {
  const h = strings.exportHeaders
  const header = [
    ...(withPlan ? [h.plan] : []),
    h.number,
    h.parent,
    h.level,
    ...LANGUAGES.map((l) => `${h.name} (${LANGUAGE_NAME[l]})`),
    ...(withDescriptions ? LANGUAGES.map((l) => `${h.description} (${LANGUAGE_NAME[l]})`) : []),
  ]
  const rows = entries.map(({ account, parent, depth }) => [
    ...(withPlan ? [strings.domainShort[account.domain]] : []),
    account.number,
    parent?.account.number ?? '',
    depth + 1,
    ...LANGUAGES.map((l) => account.name[l]),
    ...(withDescriptions ? LANGUAGES.map((l) => account.description[l]) : []),
  ])
  return [header, ...rows]
}

export const columnWidths = (withPlan = false) => [...(withPlan ? [14] : []), 14, 14, 8, 50, 50, 50, 80, 80, 80]
