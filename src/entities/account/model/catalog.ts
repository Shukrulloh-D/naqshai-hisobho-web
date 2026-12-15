import { ACCOUNT_DOMAINS, isAccountDomain, type AccountDomain } from '@/shared/config/domains'
import type { Language, Localized } from '@/shared/i18n'
import { normalize } from '@/shared/lib/normalize'
import { accountKey, numberToSlug } from '../lib/slug'
import type { Account, AccountRecord, Entry } from './types'

/**
 * Неизменяемый каталог счетов с готовой иерархией (порт AccountCatalog.kt).
 *
 * Родитель счета — ближайший счет, номер которого без хвостовых нулей является префиксом
 * номера этого счета (10101 → 10100 → 10000). В исламском и бизнес-плане родитель задан явно.
 */
export class Catalog {
  private readonly byDomain = new Map<AccountDomain, Entry[]>()
  private readonly byKey = new Map<string, Entry>()

  constructor(accounts: Account[]) {
    const grouped = Map.groupBy(accounts, (a) => a.domain)
    for (const domain of ACCOUNT_DOMAINS) {
      const list = grouped.get(domain)
      if (!list) continue
      const entries = list.some((a) => a.parentNumber !== null) ? buildExplicit(list) : buildByNumber(list)
      this.byDomain.set(domain, entries)
      for (const entry of entries) this.byKey.set(entry.account.key, entry)
    }
  }

  static fromRecords(records: AccountRecord[]): Catalog {
    return new Catalog(parseRecords(records))
  }

  get domains(): AccountDomain[] {
    return ACCOUNT_DOMAINS.filter((d) => this.byDomain.has(d))
  }

  get size(): number {
    return this.byKey.size
  }

  entries(domain: AccountDomain): Entry[] {
    return this.byDomain.get(domain) ?? []
  }

  find(key: string): Entry | undefined {
    return this.byKey.get(key)
  }

  /** Поиск по адресу страницы: /account/credit/10101. */
  findBySlug(domain: AccountDomain, slug: string): Entry | undefined {
    return this.entries(domain).find((e) => numberToSlug(e.account.number) === slug)
  }

  /** Разделы (классы) плана верхнего уровня: активы, обязательства… */
  sections(domain: AccountDomain): Entry[] {
    return this.entries(domain).filter((e) => e.parent === null)
  }

  /**
   * Поиск внутри одного плана с ранжированием: сначала совпадения по началу номера,
   * затем по номеру в любом месте, затем по названию на текущем языке, затем по всему тексту.
   * Внутри одного ранга сохраняется порядок плана.
   */
  search(domain: AccountDomain, query: string, language: Language, sectionKey: string | null = null): Entry[] {
    const all = this.entries(domain)
    const scope = sectionKey === null ? all : all.filter((e) => rootOf(e).account.key === sectionKey)
    const q = normalize(query.trim())
    if (q === '') return scope

    const digits = q.replaceAll(' ', '')
    const numberQuery = /^\d+$/.test(digits)
    const terms = q.split(' ').filter(Boolean)

    const ranked: Array<[number, Entry]> = []
    for (const entry of scope) {
      const { number } = entry.account
      let rank: number
      if (numberQuery && number.startsWith(digits)) rank = 0
      else if (numberQuery && number.includes(digits)) rank = 1
      else if (terms.every((t) => normalize(entry.account.name[language]).includes(t))) rank = 2
      else if (terms.every((t) => entry.searchIndex.includes(t))) rank = 3
      else continue
      ranked.push([rank, entry])
    }
    // Array.prototype.sort стабилен — порядок внутри ранга сохраняется.
    return ranked.sort((a, b) => a[0] - b[0]).map(([, entry]) => entry)
  }
}

/** Раздел верхнего уровня, к которому относится счет (сам счет, если он раздел). */
export function rootOf(entry: Entry): Entry {
  let node = entry
  while (node.parent) node = node.parent
  return node
}

/** Предки от раздела до непосредственного родителя. */
export function ancestorsOf(entry: Entry): Entry[] {
  const result: Entry[] = []
  for (let node = entry.parent; node; node = node.parent) result.push(node)
  return result.reverse()
}

/** Записи с неизвестным планом или без номера пропускаются. */
export function parseRecords(records: AccountRecord[]): Account[] {
  const accounts: Account[] = []
  for (const record of records) {
    const number = record.number?.trim() ?? ''
    if (number === '' || !isAccountDomain(record.domain)) continue
    const parent = record.parent?.trim()
    accounts.push({
      number,
      domain: record.domain,
      name: toLocalized(record.name),
      description: toLocalized(record.desc),
      parentNumber: parent ? parent : null,
      key: accountKey(record.domain, number),
    })
  }
  return accounts
}

function toLocalized(value: Partial<Localized> | undefined): Localized {
  return {
    tj: value?.tj?.trim() ?? '',
    ru: value?.ru?.trim() ?? '',
    en: value?.en?.trim() ?? '',
  }
}

function buildSearchIndex(account: Account): string {
  const { name, description } = account
  return normalize(
    [account.number, name.tj, name.ru, name.en, description.tj, description.ru, description.en].join(' '),
  )
}

function makeEntry(account: Account, parent: Entry | null, depth: number): Entry {
  const entry: Entry = { account, parent, depth, children: [], searchIndex: buildSearchIndex(account) }
  parent?.children.push(entry)
  return entry
}

/** Иерархия по номерам: 10101 → 10100 → 10000. */
function buildByNumber(list: Account[]): Entry[] {
  const stack: Entry[] = []
  const sorted = list.toSorted((a, b) => (a.number < b.number ? -1 : a.number > b.number ? 1 : 0))
  return sorted.map((account) => {
    const stem = trimZeros(account.number)
    while (stack.length > 0) {
      const topStem = trimZeros(stack.at(-1)!.account.number)
      if (topStem.length < stem.length && stem.startsWith(topStem)) break
      stack.pop()
    }
    const entry = makeEntry(account, stack.at(-1) ?? null, stack.length)
    stack.push(entry)
    return entry
  })
}

/** Иерархия из данных (исламский и бизнес-план); порядок — как в документе. */
function buildExplicit(list: Account[]): Entry[] {
  const byNumber = new Map<string, Entry>()
  return list.map((account) => {
    const parent = account.parentNumber ? (byNumber.get(account.parentNumber) ?? null) : null
    const entry = makeEntry(account, parent, parent ? parent.depth + 1 : 0)
    byNumber.set(account.number, entry)
    return entry
  })
}

function trimZeros(number: string): string {
  return number.replace(/0+$/, '')
}
