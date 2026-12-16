import { describe, expect, it } from 'vitest'
import { Catalog } from '@/entities/account'
import { STRINGS } from '@/shared/i18n'
import { planTable } from './plan-table'

const catalog = Catalog.fromRecords([
  { number: '10000', domain: 'credit', name: { tj: 'Дороиҳо', ru: 'Активы', en: 'Assets' } },
  { number: '10100', domain: 'credit', name: { tj: 'Пули нақд', ru: 'Наличные', en: 'Cash' }, desc: { ru: 'Описание' } },
])
const entries = catalog.entries('credit')

describe('planTable', () => {
  it('заголовок, родитель и уровень', () => {
    const table = planTable(entries, STRINGS.ru, { withDescriptions: false })
    expect(table[0]).toEqual(['Номер', 'Родительский счёт', 'Уровень', 'Название (Тоҷикӣ)', 'Название (Русский)', 'Название (English)'])
    expect(table[2]).toEqual(['10100', '10000', 2, 'Пули нақд', 'Наличные', 'Cash'])
  })

  it('с описаниями добавляет три колонки', () => {
    const table = planTable(entries, STRINGS.ru, { withDescriptions: true })
    expect(table[0]).toHaveLength(9)
    expect(table[2]?.[7]).toBe('Описание')
  })

  it('колонка «План» для нескольких планов в одном файле', () => {
    const table = planTable(entries, STRINGS.ru, { withDescriptions: false, withPlan: true })
    expect(table[0]?.[0]).toBe('План')
    expect(table[1]?.[0]).toBe('Кредитные')
  })
})
