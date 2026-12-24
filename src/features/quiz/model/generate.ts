import { rootOf, type Catalog, type Entry } from '@/entities/account'
import type { Language } from '@/shared/i18n'
import { normalize } from '@/shared/lib'
import { MAX_QUIZ_SIZE, QUIZ_SIZES, type Question, type QuizConfig, type QuizLevel } from './types'

export const OPTIONS_PER_QUESTION = 4

type Random = () => number

// Счета, о которых можно спросить: с номером (не диапазоном) и названием на текущем языке.
export function quizPool(catalog: Catalog, { domain, section }: Pick<QuizConfig, 'domain' | 'section'>, language: Language) {
  return catalog
    .entries(domain)
    .filter((e) => !e.account.number.includes('–') && e.account.name[language])
    .filter((e) => !section || rootOf(e).account.key === section)
}

// Сколько вопросов предложить. Последнее число — все счета, если их не больше MAX_QUIZ_SIZE.
export function quizSizes(count: number): number[] {
  const sizes = QUIZ_SIZES.filter((s) => s < count)
  return count <= MAX_QUIZ_SIZE ? [...sizes, count] : sizes
}

interface GenerateOptions {
  // Спрашивать только об этих счетах (ошибки, избранное); варианты ответа — из всего раздела.
  keys?: readonly string[]
  // Повторить именно эти вопросы.
  only?: Question[]
  random?: Random
}

export function generateQuiz(
  catalog: Catalog,
  config: QuizConfig,
  language: Language,
  { keys, only, random = Math.random }: GenerateOptions = {},
): Question[] {
  const pool = quizPool(catalog, config, language)
  if (pool.length < OPTIONS_PER_QUESTION) return []

  const nameOf = (e: Entry) => normalize(e.account.name[language])
  const nameCount = new Map<string, number>()
  for (const e of pool) nameCount.set(nameOf(e), (nameCount.get(nameOf(e)) ?? 0) + 1)
  // «Прочие расходы» встречаются в разных группах — по такому названию номер не угадать.
  const hasUniqueName = (e: Entry) => nameCount.get(nameOf(e)) === 1

  const targets = only
    ? only.map((q) => ({ entry: catalog.find(q.key)!, kind: q.kind }))
    : shuffle(keys ? pool.filter((e) => keys.includes(e.account.key)) : pool, random)
        .slice(0, config.size)
        .map((entry) => {
          const kind = random() < 0.5 && hasUniqueName(entry) ? 'number' : 'name'
          return { entry, kind } as const
        })

  return targets.map(({ entry, kind }) => {
    const options = (level: QuizLevel) =>
      shuffle([entry, ...distractors(entry, pool, kind, level, nameOf, random)], random).map((e) => e.account.key)
    return {
      kind,
      key: entry.account.key,
      options: { easy: options('easy'), normal: options('normal'), hard: options('hard') },
    }
  })
}

// Откуда брать неверные варианты (по порядку, пока не наберется три):
// легкий — из других разделов, ответы явно разные; обычный — из того же раздела;
// сложный — из той же группы, варианты почти одинаковые.
function distractors(
  entry: Entry,
  pool: Entry[],
  kind: Question['kind'],
  level: QuizLevel,
  nameOf: (e: Entry) => string,
  random: Random,
) {
  const root = rootOf(entry)
  const tiers = {
    easy: [pool.filter((e) => rootOf(e) !== root), pool.filter((e) => e.parent !== entry.parent), pool],
    normal: [pool.filter((e) => rootOf(e) === root && e.parent !== entry.parent), pool.filter((e) => rootOf(e) === root), pool],
    hard: [pool.filter((e) => e.parent === entry.parent), pool.filter((e) => rootOf(e) === root), pool],
  }[level]
  const label = kind === 'name' ? nameOf : (e: Entry) => e.account.number
  const used = new Set([label(entry)])
  const result: Entry[] = []
  for (const tier of tiers) {
    for (const e of shuffle(tier, random)) {
      if (result.length === OPTIONS_PER_QUESTION - 1) return result
      if (used.has(label(e))) continue
      used.add(label(e))
      result.push(e)
    }
  }
  return result
}

function shuffle<T>(items: T[], random: Random): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}
