import type { AccountDomain } from '@/shared/config/domains'
import type { Localized } from '@/shared/i18n'

/** Запись в accounts.json — в том виде, как ее пишут скрипты Android-проекта. */
export interface AccountRecord {
  number: string
  domain: string
  name?: Partial<Localized>
  desc?: Partial<Localized>
  /** Явный родитель (исламский и бизнес-план); иначе родитель вычисляется по номеру. */
  parent?: string
}

export interface Account {
  number: string
  domain: AccountDomain
  name: Localized
  description: Localized
  parentNumber: string | null
  /** Уникальный ключ: номера уникальны только внутри одного плана. */
  key: string
}

/** Узел дерева счетов. */
export interface Entry {
  account: Account
  parent: Entry | null
  depth: number
  children: Entry[]
  /** Нормализованный текст для поиска: номер, названия и описания на всех языках. */
  searchIndex: string
}
