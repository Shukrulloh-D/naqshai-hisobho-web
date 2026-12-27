import { ACCOUNT_DOMAINS, oneOf, type AccountDomain } from '@/shared/config'
import type { Language, Localized } from '@/shared/i18n'
import { toSlug } from '../lib/slug'
import { SearchIndex, type SearchResult } from './search/search-index'
import type { Account, AccountDetails, AccountLink, AccountRecord, Entry } from './types'

// Порт AccountCatalog.kt из Android-версии.
export class Catalog {
  private byDomain = new Map<AccountDomain, Entry[]>()
  private byKey = new Map<string, Entry>()
  private bySlug = new Map<string, Entry>()
  private byNumber = new Map<string, Entry[]>()
  private indexes = new Map<AccountDomain, SearchIndex>()

  constructor(accounts: Account[]) {
    const grouped = Map.groupBy(accounts, (a) => a.domain)
    for (const domain of ACCOUNT_DOMAINS) {
      const list = grouped.get(domain)
      if (!list) continue
      const entries = list.some((a) => a.parentNumber) ? buildFromParents(list) : buildFromNumbers(list)
      this.byDomain.set(domain, entries)
      for (const entry of entries) {
        this.byKey.set(entry.account.key, entry)
        this.bySlug.set(`${domain}/${entry.slug}`, entry)
        this.byNumber.set(entry.slug, [...(this.byNumber.get(entry.slug) ?? []), entry])
      }
    }
  }

  static fromRecords(records: AccountRecord[]): Catalog {
    return new Catalog(parseRecords(records))
  }

  get domains(): AccountDomain[] {
    return [...this.byDomain.keys()]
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

  findBySlug(domain: string, slug: string): Entry | undefined {
    return this.bySlug.get(`${domain}/${slug}`)
  }

  // Все планы, где есть счет с таким номером.
  findByNumber(slug: string): Entry[] {
    return this.byNumber.get(slug) ?? []
  }

  get numberSlugs(): string[] {
    return [...this.byNumber.keys()]
  }

  sections(domain: AccountDomain): Entry[] {
    return this.entries(domain).filter((e) => !e.parent)
  }

  // Подробности о порядке и опечатках — в search/search-index.ts.
  search(domain: AccountDomain, query: string, language: Language, sectionKey: string | null = null): SearchResult {
    const result = query.trim()
      ? this.searchIndex(domain).search(query, language)
      : { entries: this.entries(domain), marks: new Set<string>() }
    if (!sectionKey) return result
    return { ...result, entries: result.entries.filter((e) => rootOf(e).account.key === sectionKey) }
  }

  // Индекс плана строится при первом поиске в нем, чтобы не замедлять открытие справочника.
  private searchIndex(domain: AccountDomain): SearchIndex {
    let index = this.indexes.get(domain)
    if (!index) {
      index = new SearchIndex(this.entries(domain))
      this.indexes.set(domain, index)
    }
    return index
  }
}

export function rootOf(entry: Entry): Entry {
  let node = entry
  while (node.parent) node = node.parent
  return node
}

export function ancestorsOf(entry: Entry): Entry[] {
  const result: Entry[] = []
  for (let node = entry.parent; node; node = node.parent) result.unshift(node)
  return result
}

export function toDetails(entry: Entry, catalog: Catalog): AccountDetails {
  return {
    ...toLink(entry),
    numberIsUnique: catalog.findByNumber(entry.slug).length === 1,
    // Описания предков нужны: счет без своего текста показывает описание группы.
    ancestors: ancestorsOf(entry).map(toLink),
    children: entry.children.map((child) => ({ ...toLink(child), description: EMPTY })),
  }
}

export function parseRecords(records: AccountRecord[]): Account[] {
  return records.flatMap((record) => {
    const number = record.number?.trim()
    if (!number || !oneOf(ACCOUNT_DOMAINS, record.domain)) return []
    return {
      key: `${record.domain}:${number}`,
      number,
      domain: record.domain,
      name: localized(record.name),
      description: localized(record.desc),
      parentNumber: record.parent?.trim() || null,
    }
  })
}

const EMPTY: Localized = { tj: '', ru: '', en: '' }

function localized(value?: Partial<Localized>): Localized {
  return { tj: value?.tj?.trim() ?? '', ru: value?.ru?.trim() ?? '', en: value?.en?.trim() ?? '' }
}

function toLink({ account }: Entry): AccountLink {
  const { key, domain, number, name, description } = account
  return { key, domain, number, name, description }
}

function createEntry(account: Account, parent: Entry | null): Entry {
  const entry: Entry = {
    account,
    parent,
    children: [],
    depth: parent ? parent.depth + 1 : 0,
    slug: toSlug(account.number),
  }
  parent?.children.push(entry)
  return entry
}

// Родитель — ближайший счет, чей номер без хвостовых нулей — префикс номера: 10101 → 10100 → 10000.
function buildFromNumbers(accounts: Account[]): Entry[] {
  const stack: Entry[] = []
  const stem = (number: string) => number.replace(/0+$/, '')
  return accounts
    .toSorted((a, b) => (a.number < b.number ? -1 : a.number > b.number ? 1 : 0))
    .map((account) => {
      const own = stem(account.number)
      while (stack.length) {
        const top = stem(stack.at(-1)!.account.number)
        if (top.length < own.length && own.startsWith(top)) break
        stack.pop()
      }
      const entry = createEntry(account, stack.at(-1) ?? null)
      stack.push(entry)
      return entry
    })
}

// Исламский и бизнес-план: родитель указан в данных, порядок — как в документе.
function buildFromParents(accounts: Account[]): Entry[] {
  const byNumber = new Map<string, Entry>()
  return accounts.map((account) => {
    const parent = account.parentNumber ? (byNumber.get(account.parentNumber) ?? null) : null
    const entry = createEntry(account, parent)
    byNumber.set(account.number, entry)
    return entry
  })
}
