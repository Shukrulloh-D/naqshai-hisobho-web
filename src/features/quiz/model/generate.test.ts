import { describe, expect, it } from 'vitest'
import { Catalog, type AccountRecord } from '@/entities/account'
import { generateQuiz, inRange, quizPool, quizSizes } from './generate'
import { QUIZ_LEVELS } from './types'

const acc = (number: string, ru: string, domain = 'credit'): AccountRecord => ({
  number,
  domain,
  name: { tj: ru, ru, en: ru },
})

const catalog = Catalog.fromRecords([
  acc('10000', 'Активы'),
  acc('10100', 'Наличность'),
  acc('10101', 'Касса – национальная валюта'),
  acc('10105', 'Касса – иностранная валюта'),
  acc('10107', 'Прочие'),
  acc('10200', 'Счета в банках'),
  acc('10201', 'Прочие'),
  acc('20000', 'Обязательства'),
  acc('20100', 'Депозиты'),
])

// Детерминированный генератор, чтобы тесты не зависели от случая.
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

const config = { domain: 'credit', mode: 'train', timed: false, section: null, range: null, source: 'all', size: 5 } as const

describe('inRange', () => {
  const pick = (from: string, to: string) => ['10100', '10101', '10299', '10300', '20100'].filter((n) => inRange(n, { from, to }))

  it('границы входят в диапазон, пустая граница не ограничивает', () => {
    expect(pick('10101', '10300')).toEqual(['10101', '10299', '10300'])
    expect(pick('10300', '')).toEqual(['10300', '20100'])
    expect(pick('', '10100')).toEqual(['10100'])
    expect(inRange('10100', null)).toBe(true)
  })

  it('начало номера — вся группа', () => {
    expect(pick('101', '102')).toEqual(['10100', '10101', '10299'])
    expect(pick('2', '2')).toEqual(['20100'])
  })

  it('перепутанные границы ничего не дают', () => {
    expect(pick('20100', '10100')).toEqual([])
  })
})

describe('generateQuiz', () => {
  it('создает нужное число вопросов без повторов', () => {
    const quiz = generateQuiz(catalog, config, 'ru', { random: seeded(1) })
    expect(quiz).toHaveLength(5)
    expect(new Set(quiz.map((q) => q.key)).size).toBe(5)
  })

  it('в каждом вопросе 4 разных варианта, один из них верный', () => {
    for (let seed = 1; seed < 30; seed++) {
      for (const q of generateQuiz(catalog, config, 'ru', { random: seeded(seed) })) {
        for (const level of QUIZ_LEVELS) {
          const options = q.options[level]
          expect(options).toHaveLength(4)
          expect(new Set(options).size).toBe(4)
          expect(options).toContain(q.key)
        }
      }
    }
  })

  it('варианты-названия не повторяются по тексту', () => {
    for (let seed = 1; seed < 30; seed++) {
      for (const q of generateQuiz(catalog, config, 'ru', { random: seeded(seed) }).filter((q) => q.kind === 'name')) {
        for (const level of QUIZ_LEVELS) {
          const names = q.options[level].map((k) => catalog.find(k)!.account.name.ru)
          expect(new Set(names).size).toBe(4)
        }
      }
    }
  })

  it('по неуникальному названию не спрашивает номер', () => {
    for (let seed = 1; seed < 30; seed++) {
      const quiz = generateQuiz(catalog, { ...config, size: 9 }, 'ru', { random: seeded(seed) })
      for (const q of quiz.filter((q) => q.key === 'credit:10107' || q.key === 'credit:10201')) {
        expect(q.kind).toBe('name')
      }
    }
  })

  it('ограничивается разделом и возвращает пусто, если счетов меньше четырех', () => {
    expect(quizPool(catalog, { domain: 'credit', section: 'credit:10000' }, 'ru')).toHaveLength(7)
    expect(generateQuiz(catalog, { ...config, section: 'credit:20000' }, 'ru')).toEqual([])
  })

  it('повтор ошибок спрашивает те же счета тем же способом', () => {
    const quiz = generateQuiz(catalog, config, 'ru', { random: seeded(3) })
    const retry = generateQuiz(catalog, config, 'ru', { random: seeded(4), only: quiz.slice(0, 2) })
    expect(retry.map((q) => [q.key, q.kind])).toEqual(quiz.slice(0, 2).map((q) => [q.key, q.kind]))
  })
})

describe('уровни сложности', () => {
  it('легкий: неверные варианты из другого раздела, если они есть', () => {
    for (let seed = 1; seed < 20; seed++) {
      for (const q of generateQuiz(catalog, config, 'ru', { random: seeded(seed) })) {
        const otherRoot = q.options.easy.filter((k) => k !== q.key && k[7] !== q.key[7])
        // В другом разделе (2xxxx или 1xxxx) счетов хватает хотя бы на один вариант.
        expect(otherRoot.length).toBeGreaterThan(0)
      }
    }
  })

  it('сложный: для 10101 первыми идут счета той же группы', () => {
    const [q] = generateQuiz(catalog, config, 'ru', {
      random: seeded(3),
      only: [{ kind: 'name', key: 'credit:10101', options: { easy: [], normal: [], hard: [] } }],
    })
    expect(q!.options.hard).toEqual(expect.arrayContaining(['credit:10105', 'credit:10107']))
    expect(q!.options.hard.every((k) => k[7] === '1')).toBe(true)
  })
})

describe('количество вопросов', () => {
  it.each([
    [1, [1]],
    [7, [7]],
    [10, [10]],
    [25, [10, 20, 25]],
    [50, [10, 20, 30, 50]],
    [100, [10, 20, 30, 50, 100]],
    [101, [10, 20, 30, 50]],
    [2647, [10, 20, 30, 50]],
  ])('%i счетов → %j', (count, sizes) => {
    expect(quizSizes(count)).toEqual(sizes)
  })
})

describe('ошибки и избранное', () => {
  const filter = (key: string) => ['credit:10101', 'credit:20100', 'budget:10101'].includes(key)

  it('спрашивает только о своих счетах, варианты берет из всего раздела', () => {
    const quiz = generateQuiz(catalog, config, 'ru', { filter, random: seeded(2) })
    expect(quiz.map((q) => q.key).sort()).toEqual(['credit:10101', 'credit:20100'])
    for (const q of quiz) for (const level of QUIZ_LEVELS) expect(new Set(q.options[level]).size).toBe(4)
  })

  it('счета из другого раздела и плана не попадают', () => {
    const quiz = generateQuiz(catalog, { ...config, section: 'credit:10000' }, 'ru', { filter })
    expect(quiz.map((q) => q.key)).toEqual(['credit:10101'])
  })

  it('нечего спрашивать — пустой тест', () => {
    expect(generateQuiz(catalog, config, 'ru', { filter: () => false })).toEqual([])
  })
})
