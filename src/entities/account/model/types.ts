import type { AccountDomain } from '@/shared/config'
import type { Localized } from '@/shared/i18n'

// Запись в accounts.json, как ее пишут скрипты Android-проекта (tools/accounts_io.py).
export interface AccountRecord {
  number: string
  domain: string
  name?: Partial<Localized>
  desc?: Partial<Localized>
  parent?: string
}

export interface Account {
  key: string
  number: string
  domain: AccountDomain
  name: Localized
  description: Localized
  parentNumber: string | null
}

export interface Entry {
  account: Account
  parent: Entry | null
  children: Entry[]
  depth: number
  slug: string
  // Нормализованный текст для поиска: название на каждом языке и все сразу.
  searchName: Localized
  searchText: string
}

export interface AccountLink {
  key: string
  domain: AccountDomain
  number: string
  name: Localized
  description: Localized
}

// Данные карточки собираются при сборке и попадают прямо в HTML страницы.
export interface AccountDetails extends AccountLink {
  // Номер только в одном плане — для него работает короткая ссылка /account/<номер>.
  numberIsUnique: boolean
  ancestors: AccountLink[]
  children: AccountLink[]
}
