import type { AccountDomain } from '@/shared/config/domains'
import type { Localized } from '@/shared/i18n'
import { ancestorsOf } from './catalog'
import type { Entry } from './types'

/** Ссылка на соседний счет (предок или вложенный) — только то, что нужно для строки списка. */
export interface AccountLink {
  key: string
  domain: AccountDomain
  number: string
  name: Localized
  description: Localized
}

/**
 * Данные карточки счета. Собираются на сервере при сборке страницы и передаются
 * в клиентский компонент — так карточка видна сразу, без загрузки всего справочника.
 */
export interface AccountDetailData extends AccountLink {
  ancestors: AccountLink[]
  children: AccountLink[]
}

const EMPTY: Localized = { tj: '', ru: '', en: '' }

function toLink(entry: Entry, withDescription: boolean): AccountLink {
  const { key, domain, number, name, description } = entry.account
  return { key, domain, number, name, description: withDescription ? description : EMPTY }
}

export function toDetailData(entry: Entry): AccountDetailData {
  return {
    ...toLink(entry, true),
    // Описания предков нужны: счет без своего текста показывает описание группы.
    ancestors: ancestorsOf(entry).map((a) => toLink(a, true)),
    children: entry.children.map((c) => toLink(c, false)),
  }
}
