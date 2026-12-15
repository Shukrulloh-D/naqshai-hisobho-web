// Копирует данные справочника из Android-проекта в веб-версию.
// Источник по умолчанию — ~/fehrist; другой путь: FEHRIST_DIR=/путь npm run sync-data
import { copyFileSync, existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const androidDir = process.env.FEHRIST_DIR ?? join(homedir(), 'fehrist')
const source = join(androidDir, 'app/src/main/assets/accounts.json')
const target = new URL('../public/data/accounts.json', import.meta.url)

if (!existsSync(source)) {
  console.error(`Не найден файл данных: ${source}`)
  process.exit(1)
}

const records = JSON.parse(readFileSync(source, 'utf8'))
copyFileSync(source, target)

const byDomain = Object.groupBy(records, (r) => r.domain)
const summary = Object.entries(byDomain).map(([d, list]) => `${d} ${list.length}`).join(', ')
console.log(`Скопировано ${records.length} счетов (${summary})`)
