import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Catalog } from '../model/catalog'

let catalog: Promise<Catalog> | undefined

// При сборке страниц справочник читается с диска один раз.
export function readCatalog(): Promise<Catalog> {
  catalog ??= readFile(join(process.cwd(), 'public/data/accounts.json'), 'utf8').then((text) =>
    Catalog.fromRecords(JSON.parse(text)),
  )
  return catalog
}
