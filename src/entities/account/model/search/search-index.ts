import type { Language } from '@/shared/i18n'
import type { Entry } from '../types'
import { SYNONYM_RULES } from './synonyms'
import { isRelated, respell, stemOf, typoDistance, typosAllowed, wordsOf } from './text'

const LANGUAGES: Language[] = ['tj', 'ru', 'en']

// Насколько слово счета похоже на слово запроса.
const EXACT = 1
const SAME_STEM = 0.95
const PREFIX = 0.9
const RELATED = 0.8
const SYNONYM = 0.75
const INSIDE = 0.45
const TYPO = 0.6
// Где слово нашлось.
const NAME = 1
const OTHER_NAME = 0.85
const ANCESTOR = 0.4
const DESCRIPTION = 0.25

const RARE = 5

// Служебные слова не должны влиять на поиск: «куда записать бензин» = «бензин».
const STOP_WORDS = new Set(
  (
    'в во на по и или для за от из с со к ко о об у при до не что где куда как какой какая какие это мне ' +
    'записать провести отнести учесть учитывать купил купили купить покупку ' +
    'бо аз дар ба барои ва е ки кадом кучо the a an of for to in on and or by with how where'
  ).split(' '),
)

export interface SearchResult {
  entries: Entry[]
  // Слова счетов, которые совпали с запросом: их подсвечивает список.
  marks: Set<string>
}

interface Word {
  text: string
  stem: string
  language: Language
  names: number[] // номера счетов, у которых слово в названии
  descriptions: number[]
}

// Одно понятие запроса: слово или устойчивое выражение вроде «заработная плата».
interface Term {
  own: Scores // лучшая оценка каждого счета по его собственному тексту
  inherited: Scores // то же с учетом групп, в которые входит счет
  weight: number // редкое слово важнее частого
}

type Scores = Float32Array<ArrayBuffer>
type Matcher = (word: Word) => number

// Индекс одного плана: слово → счета. Запрос сверяется со словарем (тысячи слов), а не с текстами (мегабайты).
export class SearchIndex {
  private words: Word[] = []
  private parents: Int32Array
  private nameLengths: Record<Language, Uint8Array>
  private firstWords: Record<Language, string[]> = { tj: [], ru: [], en: [] }
  private rules = SYNONYM_RULES.flatMap(({ says, means }) =>
    says.map((phrase) => ({ says: wordsOf(phrase), means })),
  )

  constructor(private entries: Entry[]) {
    const size = entries.length
    const position = new Map(entries.map((entry, i) => [entry, i]))
    this.parents = Int32Array.from(entries, (e) => (e.parent ? position.get(e.parent)! : -1))
    this.nameLengths = { tj: new Uint8Array(size), ru: new Uint8Array(size), en: new Uint8Array(size) }

    for (const language of LANGUAGES) {
      const vocabulary = new Map<string, Word>()
      const add = (text: string, field: 'names' | 'descriptions', i: number) => {
        let word = vocabulary.get(text)
        if (!word) {
          word = { text, stem: stemOf(text, language), language, names: [], descriptions: [] }
          vocabulary.set(text, word)
        }
        if (word[field].at(-1) !== i) word[field].push(i)
      }
      entries.forEach(({ account }, i) => {
        const name = wordsOf(account.name[language])
        this.nameLengths[language][i] = Math.min(name.length, 255)
        this.firstWords[language].push(name[0] ?? '')
        for (const word of name) add(word, 'names', i)
        for (const word of wordsOf(account.description[language])) add(word, 'descriptions', i)
      })
      this.words.push(...vocabulary.values())
    }
  }

  search(query: string, language: Language): SearchResult {
    const byNumber = this.searchNumber(query)
    if (byNumber) return { entries: byNumber, marks: new Set() }

    const found = this.searchWords(query, language)
    if (found.entries.length) return found.complete ? found : this.searchWords(query, language, true)
    for (const variant of respell(query)) {
      const result = this.searchWords(variant, language)
      if (result.entries.length) return result
    }
    // Опечатки — последними: пока слово находится как есть, похожие слова только мешают.
    const latin = /[a-z]/i.test(query)
    for (const variant of latin ? [query, ...respell(query).slice(0, 1)] : [query]) {
      const result = this.searchWords(variant, language, true)
      if (result.entries.length) return result
    }
    return found
  }

  // Порядок: начало номера, затем номер в любом месте. Внутри — порядок плана.
  private searchNumber(query: string): Entry[] | null {
    const digits = query.replace(/[\s.\-–—]/g, '')
    if (!/^\d+$/.test(digits)) return null
    const starts = this.entries.filter((e) => e.account.number.startsWith(digits))
    const inside = this.entries.filter((e) => e.account.number.includes(digits) && !starts.includes(e))
    if (starts.length || inside.length) return [...starts, ...inside]
    // Лицевой счет банка начинается с балансового: 10101972… → 10101.
    // Последние цифры могут быть и просто лишними, поэтому отбрасываем их по одной.
    for (let length = digits.length - 1; length >= 3; length--) {
      const head = digits.slice(0, length)
      const near = this.entries.filter((e) => e.account.number.startsWith(head))
      if (near.length) return near
    }
    return []
  }

  private searchWords(query: string, language: Language, withTypos = false): SearchResult & { complete: boolean } {
    const marks = new Set<string>()
    let groups = this.splitTerms(wordsOf(query.replace(/з\/п/gi, 'зп')))
    const meaningful = groups.filter((group) => group.length > 1 || !STOP_WORDS.has(group[0]!))
    if (meaningful.length) groups = meaningful

    // «счет касса» — человек ищет кассу, а не слово «счет».
    if (groups.length > 1 && /^(счет|хисоб)$/.test(groups[0]!.join())) groups = groups.slice(1)

    const terms = groups
      .map((group) => this.matchTerm(group, language, withTypos, marks))
      .filter((term) => term.weight > 0)
    const ranked = this.rank(terms, groups.flat().length, language, marks)
    return { entries: ranked.map((i) => this.entries[i]!), marks, complete: terms.length === groups.length }
  }

  // «заработная плата отпуск» → [заработная плата] [отпуск]
  private splitTerms(words: string[]): string[][] {
    const terms: string[][] = []
    for (let i = 0; i < words.length; ) {
      const length = [3, 2].find((n) => i + n <= words.length && this.meaningsOf(words.slice(i, i + n)).length) ?? 1
      terms.push(words.slice(i, i + length))
      i += length
    }
    return terms
  }

  private meaningsOf(term: string[]): string[] {
    return this.rules
      .filter(({ says }) => says.length === term.length && says.every((word, i) => isSameWord(word, term[i]!)))
      .flatMap(({ means }) => means)
  }

  private matchTerm(words: string[], language: Language, withTypos: boolean, marks: Set<string>): Term {
    let own = this.matchAll(words.map(asTyped), language, marks)
    // «касса 101» — слово вместе с началом номера.
    if (/^\d+$/.test(words[0]!)) {
      this.entries.forEach(({ account }, i) => {
        if (account.number.startsWith(words[0]!)) own[i] = EXACT
      })
    }
    let meanings = this.meaningsOf(words)

    const found = own.filter((score) => score > 0)
    // Слово почти не встречается и только похоже на настоящее — возможно, это опечатка: «кредет», «дебеторская».
    const doubtful = found.length > 0 && found.length <= RARE && !found.some((score) => score > RELATED)
    if (words.length === 1 && !meanings.length && (doubtful || (withTypos && !found.length))) {
      const fixed = this.fixTypo(words[0]!)
      own = maxOf(own, this.matchAll([(w) => (fixed.has(w.text) ? TYPO : 0)], language, marks))
      meanings = this.rules.filter(({ says }) => says.length === 1 && fixed.has(says[0]!)).flatMap((r) => r.means)
    }

    for (const phrase of meanings) {
      const matchers = phrase.split(' ').map(asSynonym)
      own = maxOf(own, this.matchAll(matchers, language, marks, true))
    }

    const inherited = own.slice()
    let hits = 0
    // Родитель всегда стоит в плане раньше своих счетов, поэтому хватает одного прохода.
    this.parents.forEach((parent, i) => {
      if (own[i]! > 0) hits++
      if (parent >= 0) inherited[i] = Math.max(own[i]!, Math.min(inherited[parent]!, 1) * ANCESTOR)
    })
    return { own, inherited, weight: hits ? Math.log(1 + this.entries.length / hits) : 0 }
  }

  // Счет подходит, если в нем есть все слова. Оценка — средняя по словам.
  private matchAll(matchers: Matcher[], language: Language, marks: Set<string>, namesOnly = false): Scores {
    const total: Scores = new Float32Array(this.entries.length)
    const matched = new Set<string>()
    matchers.forEach((matcher, step) => {
      const scores: Scores = new Float32Array(this.entries.length)
      for (const word of this.words) {
        const quality = matcher(word)
        if (!quality) continue
        matched.add(word.text)
        const inName = quality * (word.language === language ? NAME : OTHER_NAME)
        for (const i of word.names) if (inName > scores[i]!) scores[i] = inName
        if (namesOnly) continue
        const inDescription = quality * DESCRIPTION
        for (const i of word.descriptions) if (inDescription > scores[i]!) scores[i] = inDescription
      }
      scores.forEach((score, i) => {
        total[i] = step === 0 ? score : total[i]! && score ? total[i]! + score : 0
      })
    })
    if (total.some((score) => score > 0)) {
      for (const word of matched) marks.add(word)
    }
    return total.map((score) => score / matchers.length)
  }

  private fixTypo(typed: string): Set<string> {
    const limit = typosAllowed(typed)
    let best = limit
    let fixed = new Set<string>()
    if (!limit) return fixed
    const known = [...this.words.map((w) => w.text), ...this.rules.flatMap((r) => (r.says.length === 1 ? r.says : []))]
    const stem = stemOf(typed, 'ru')
    for (const word of known) {
      if (word.length < 3 || word.startsWith(typed)) continue
      // Короткое слово сверяем целиком и только на ту же букву, иначе похожим окажется что угодно.
      const short = typed.length < 6
      if (short && word[0] !== typed[0]) continue
      const whole = typoDistance(typed, word, best, short)
      const distance = short ? whole : Math.min(whole, typoDistance(stem, word, stem.length < 5 ? 0 : best))
      if (distance > best) continue
      if (distance < best) fixed = new Set()
      best = distance
      fixed.add(word)
    }
    return fixed
  }

  private rank(terms: Term[], queryLength: number, language: Language, marks: Set<string>): number[] {
    // Слово из названия группы засчитываем, только если ни один счет не содержит все слова сам.
    const complete = this.entries.some((_, i) => terms.length > 0 && terms.every((term) => term.own[i]! > 0))
    const candidates: { i: number; covered: number; score: number }[] = []
    let bestCovered = 0
    for (let i = 0; i < this.entries.length; i++) {
      if (!terms.some((term) => term.own[i]! > 0)) continue
      let covered = 0
      let score = 0
      for (const term of terms) {
        const value = (complete ? term.own : term.inherited)[i]!
        if (value > 0) covered += term.weight
        score += value
      }
      score /= terms.length
      // Чем короче название, тем точнее попадание: «Бензин» выше, чем «Налог на бензин и масла».
      const extraWords = Math.max(0, this.nameLengths[language][i]! - queryLength)
      if (score >= SYNONYM * OTHER_NAME) {
        score += 0.2 / (1 + extraWords)
        if (marks.has(this.firstWords[language][i]!)) score += 0.1
      }
      candidates.push({ i, covered, score: Math.round(score * 20) })
      bestCovered = Math.max(bestCovered, covered)
    }
    // Если всех слов вместе нет нигде, остаются счета, где нашлись самые важные из них.
    return candidates
      .filter((c) => c.covered >= bestCovered - 1e-6)
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .map((c) => c.i)
  }
}

function maxOf(a: Scores, b: Scores): Scores {
  return a.map((score, i) => Math.max(score, b[i]!))
}

function isSameWord(a: string, b: string): boolean {
  return a === b || LANGUAGES.some((language) => stemOf(a, language) === stemOf(b, language))
}

function asTyped(typed: string): Matcher {
  const stems = { tj: stemOf(typed, 'tj'), ru: stemOf(typed, 'ru'), en: stemOf(typed, 'en') }
  return ({ text, stem, language }) => {
    if (text === typed) return EXACT
    const own = stems[language]
    if (stem === own) return SAME_STEM
    if (text.startsWith(typed)) return PREFIX
    if (own.length >= 4 && (text.startsWith(own) || isRelated(stem, own))) return RELATED
    if (typed.length >= 4 && text.includes(typed)) return INSIDE
    return 0
  }
}

function asSynonym(pattern: string): Matcher {
  if (pattern.endsWith('*')) {
    const start = pattern.slice(0, -1)
    return (word) => (word.language === 'ru' && word.text.startsWith(start) ? SYNONYM : 0)
  }
  const stem = stemOf(pattern, 'ru')
  return (word) => (word.language === 'ru' && (word.text === pattern || word.stem === stem) ? SYNONYM : 0)
}
