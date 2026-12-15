import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Catalog } from '../model/catalog'
import type { AccountRecord } from '../model/types'

let cached: Promise<Catalog> | undefined

/**
 * Только для сервера (сборки): читает public/data/accounts.json с диска.
 * Используется при генерации статических страниц счетов.
 */
export function readCatalog(): Promise<Catalog> {
  cached ??= readFile(join(process.cwd(), 'public/data/accounts.json'), 'utf8').then((text) =>
    Catalog.fromRecords(JSON.parse(text) as AccountRecord[]),
  )
  return cached
}
