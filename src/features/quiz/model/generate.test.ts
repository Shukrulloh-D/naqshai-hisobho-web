import { describe, expect, it } from 'vitest'
import { Catalog, type AccountRecord } from '@/entities/account'
import { generateQuiz, quizPool } from './generate'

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

const config = { domain: 'credit', section: null, mode: 'mixed', level: 'hard', size: 5 } as const

describe('generateQuiz', () => {
  it('создает нужное число вопросов без повторов', () => {
    const quiz = generateQuiz(catalog, config, 'ru', seeded(1))
    expect(quiz).toHaveLength(5)
    expect(new Set(quiz.map((q) => q.key)).size).toBe(5)
  })

  it('в каждом вопросе 4 разных варианта, один из них верный', () => {
    for (let seed = 1; seed < 30; seed++) {
      for (const q of generateQuiz(catalog, config, 'ru', seeded(seed))) {
        expect(q.options).toHaveLength(4)
        expect(new Set(q.options).size).toBe(4)
        expect(q.options).toContain(q.key)
      }
    }
  })

  it('варианты-названия не повторяются по тексту', () => {
    for (let seed = 1; seed < 30; seed++) {
      for (const q of generateQuiz(catalog, { ...config, mode: 'name' }, 'ru', seeded(seed))) {
        const names = q.options.map((k) => catalog.find(k)!.account.name.ru)
        expect(new Set(names).size).toBe(4)
      }
    }
  })

  it('по неуникальному названию не спрашивает номер', () => {
    for (let seed = 1; seed < 30; seed++) {
      const quiz = generateQuiz(catalog, { ...config, mode: 'number', size: 9 }, 'ru', seeded(seed))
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
    const quiz = generateQuiz(catalog, config, 'ru', seeded(3))
    const retry = generateQuiz(catalog, config, 'ru', seeded(4), quiz.slice(0, 2))
    expect(retry.map((q) => [q.key, q.kind])).toEqual(quiz.slice(0, 2).map((q) => [q.key, q.kind]))
  })
})

describe('уровни сложности', () => {
  const sameRoot = (q: { key: string; options: string[] }) =>
    q.options.filter((k) => k !== q.key).every((k) => k.slice(7, 8) === q.key.slice(7, 8))

  it('легкий: неверные варианты из другого раздела, если они есть', () => {
    for (let seed = 1; seed < 20; seed++) {
      for (const q of generateQuiz(catalog, { ...config, level: 'easy' }, 'ru', seeded(seed))) {
        const otherRoot = q.options.filter((k) => k !== q.key && k[7] !== q.key[7])
        // В другом разделе (2xxxx или 1xxxx) счетов хватает хотя бы на один вариант.
        expect(otherRoot.length).toBeGreaterThan(0)
      }
    }
  })

  it('сложный: для 10101 первыми идут счета той же группы', () => {
    const [q] = generateQuiz(catalog, { ...config, level: 'hard', mode: 'name' }, 'ru', seeded(3), [
      { kind: 'name', key: 'credit:10101', options: [] },
    ])
    expect(q!.options).toEqual(expect.arrayContaining(['credit:10105', 'credit:10107']))
    expect(sameRoot(q!)).toBe(true)
  })
})
