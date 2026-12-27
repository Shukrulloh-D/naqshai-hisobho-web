import { describe, expect, it } from 'vitest'
import { LANGUAGES } from '@/shared/i18n'
import { ENTRY_TOPICS, filterTopics } from '.'

const entries = ENTRY_TOPICS.flatMap((topic) => topic.entries)
const find = (query: string) => filterTopics(ENTRY_TOPICS, {}, query, 'ru').flatMap((topic) => topic.entries)

describe('данные проводок', () => {
  it('у каждой проводки есть дебет, кредит, три языка и страницы документа', () => {
    for (const { debit, credit, text, page } of entries) {
      expect(debit.length).toBeGreaterThan(0)
      expect(credit.length).toBeGreaterThan(0)
      for (const number of [...debit, ...credit]) expect(number).toMatch(/^\d{5}$/)
      for (const language of LANGUAGES) expect(text[language].trim()).not.toBe('')
      // В PDF таджикский текст указаний на страницах 9–91, русский — 100–181.
      expect(page.tj).toBeLessThan(92)
      expect(page.ru).toBeGreaterThan(99)
      expect(page.ru).toBeLessThan(182)
    }
  })

  it('один счет не стоит сразу в дебете и кредите, проводки не повторяются внутри темы', () => {
    for (const { debit, credit } of entries) expect(debit.filter((n) => credit.includes(n))).toEqual([])
    for (const topic of ENTRY_TOPICS) {
      const keys = topic.entries.map((e) => e.text.ru)
      expect(new Set(keys).size).toBe(keys.length)
    }
  })
})

describe('поиск проводок', () => {
  it('число — начало номера счета', () => {
    const found = find('22210')
    expect(found.length).toBeGreaterThan(0)
    expect(found.every((e) => [...e.debit, ...e.credit].includes('22210'))).toBe(true)
  })

  it('слова ищутся в тексте, пустой запрос ничего не скрывает', () => {
    expect(find('выплата зарплаты')).toHaveLength(1)
    expect(find('  ')).toHaveLength(entries.length)
    expect(find('такого нет')).toEqual([])
  })
})
