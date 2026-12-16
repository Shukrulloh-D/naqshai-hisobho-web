// Данные справочника живут в Android-репозитории; сюда они только копируются.
//
//   node scripts/sync-data.mjs               скачать с GitHub (так делает сборка на GitHub Actions)
//   node scripts/sync-data.mjs --local       взять из соседней папки ../naqshai-hisobho (или ANDROID_DIR)
//   node scripts/sync-data.mjs --if-missing  ничего не делать, если файл уже есть
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ASSET = 'app/src/main/assets/accounts.json'
const REMOTE = `https://raw.githubusercontent.com/Shukrulloh-D/Naqshai-Hisobho/main/${ASSET}`

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const target = resolve(root, 'public/data/accounts.json')
const args = new Set(process.argv.slice(2))

if (args.has('--if-missing') && existsSync(target)) process.exit(0)

let text
if (args.has('--local')) {
  const source = resolve(process.env.ANDROID_DIR ?? resolve(root, '../naqshai-hisobho'), ASSET)
  if (!existsSync(source)) fail(`Нет файла ${source}. Укажите путь к Android-проекту: FEHRIST_DIR=...`)
  text = readFileSync(source, 'utf8')
} else {
  const response = await fetch(REMOTE)
  if (!response.ok) fail(`${REMOTE}: ${response.status} ${response.statusText}`)
  text = await response.text()
}

let records
try {
  records = JSON.parse(text)
} catch (error) {
  fail(`accounts.json не разбирается как JSON: ${error.message}`)
}
if (!Array.isArray(records) || records.length === 0) fail('accounts.json пустой или не массив')

mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, text)

const counts = Object.entries(Object.groupBy(records, (r) => r.domain))
  .map(([domain, list]) => `${domain} ${list.length}`)
  .join(', ')
console.log(`accounts.json: ${records.length} счетов (${counts})`)

function fail(message) {
  console.error(message)
  process.exit(1)
}
