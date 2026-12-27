import type { Language } from '@/shared/i18n'
import { normalize } from '@/shared/lib/normalize'

// Чистые функции над словами. Ничего не знают о счетах и браузере — их можно перенести в Kotlin один к одному.

const WORD = /[\p{L}\p{N}]+/gu

export function wordsOf(text: string): string[] {
  return normalize(text).match(WORD) ?? []
}

const RUSSIAN_ENDING =
  /(иями|ями|ами|иях|ях|ах|иям|ям|ам|ием|ией|ием|ого|его|ому|ему|ыми|ими|ую|юю|ая|яя|ое|ее|ые|ие|ый|ий|ой|ых|их|ым|им|ом|ем|ей|ов|ев|ия|ии|ию|а|я|о|е|ы|и|у|ю|ь|й)$/
const TAJIK_ENDING = /(хояшон|хоямон|хои|хоро|хою|хо|ро|и|у|ю)$/
const ENGLISH_ENDING = /(ations|ation|ings|ing|ies|ed|es|s|y|e)$/
const ENDINGS: Record<Language, RegExp> = { ru: RUSSIAN_ENDING, tj: TAJIK_ENDING, en: ENGLISH_ENDING }
const MIN_STEM = 3

// Основа слова без окончания: «кассе», «кассу», «касса» → «касс».
export function stemOf(word: string, language: Language): string {
  const stem = word.replace(ENDINGS[language], '')
  return stem.length >= MIN_STEM ? stem : word
}

// Однокоренные слова с разными суффиксами: «командировк-а» и «командировочн-ые».
export function isRelated(a: string, b: string): boolean {
  const shorter = Math.min(a.length, b.length)
  let common = 0
  while (common < shorter && a[common] === b[common]) common++
  return common >= 5 && common / shorter > 0.75 && Math.max(a.length, b.length) - common <= 3
}

// Сколько опечаток прощаем: в коротких словах ни одной, иначе «банк» нашел бы «бланк».
export function typosAllowed(word: string): number {
  if (word.length < 4) return 0
  return word.length < 7 ? 1 : 2
}

// Расстояние Дамерау — Левенштейна от query до word или до любого начала word (человек мог не допечатать).
// whole — сравнивать только со словом целиком. Возвращает Infinity, если опечаток больше limit.
export function typoDistance(query: string, word: string, limit: number, whole = false): number {
  const tooFar = Infinity
  if (word.length < query.length - limit) return tooFar
  const width = Math.min(word.length, query.length + limit)
  let beforePrevious: number[] = []
  let previous = Array.from({ length: width + 1 }, (_, i) => i)
  for (let i = 1; i <= query.length; i++) {
    const current = [i]
    let best = i
    for (let j = 1; j <= width; j++) {
      const same = query[i - 1] === word[j - 1]
      let value = Math.min(previous[j]! + 1, current[j - 1]! + 1, previous[j - 1]! + (same ? 0 : 1))
      // Две буквы местами: «зарлпата».
      if (i > 1 && j > 1 && query[i - 1] === word[j - 2] && query[i - 2] === word[j - 1]) {
        value = Math.min(value, beforePrevious[j - 2]! + 1)
      }
      current.push(value)
      best = Math.min(best, value)
    }
    if (best > limit) return tooFar
    beforePrevious = previous
    previous = current
  }
  const result = whole ? (word.length > width ? tooFar : previous[width]!) : Math.min(...previous)
  return result > limit ? tooFar : result
}

const LATIN_KEYS = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`"
const RUSSIAN_KEYS = 'йцукенгшщзхъфывапролджэячсмитьбюе'

function swapKeys(text: string, from: string, to: string): string {
  return [...text].map((ch) => to[from.indexOf(ch)] ?? ch).join('')
}

const TRANSLIT: [string, string][] = [
  ['shch', 'щ'],
  ['sch', 'щ'],
  ['yo', 'е'],
  ['zh', 'ж'],
  ['kh', 'х'],
  ['gh', 'г'],
  ['ts', 'ц'],
  ['ch', 'ч'],
  ['sh', 'ш'],
  ['yu', 'ю'],
  ['ya', 'я'],
  ...[...'abcdefghijklmnopqrstuvwxyz'].map((ch, i): [string, string] => [ch, 'абцдефгхичклмнопкрстуввхиз'[i]!]),
]

function toCyrillic(word: string): string {
  let result = ''
  for (let i = 0; i < word.length; ) {
    const pair = TRANSLIT.find(([latin]) => word.startsWith(latin, i))
    result += pair ? pair[1] : word[i]
    i += pair ? pair[0].length : 1
  }
  return result
}

// Запрос набран не той раскладкой («rfccf» → «касса», «сфыр» → «cash») или латиницей («hisob» → «хисоб»).
export function respell(query: string): string[] {
  const text = query.toLowerCase()
  if (/[a-z]/.test(text)) return [toCyrillic(text), swapKeys(text, LATIN_KEYS, RUSSIAN_KEYS)]
  if (!/[а-я]/.test(text)) return []
  const swapped = swapKeys(text, RUSSIAN_KEYS, LATIN_KEYS)
  // Знаки внутри слова («,f[f») значат, что раскладка была правильной.
  return wordsOf(swapped).length === wordsOf(text).length ? [swapped] : []
}
