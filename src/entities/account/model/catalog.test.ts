import { describe, expect, it } from 'vitest'
import type { AccountDomain } from '@/shared/config'
import { normalize } from '@/shared/lib/normalize'
import { resolveDescription, sectionLabel } from '../lib/description'
import { toSlug } from '../lib/slug'
import { Catalog, ancestorsOf, parseRecords, rootOf } from './catalog'
import type { AccountRecord } from './types'

// Те же случаи, что в AccountCatalogTest.kt.
function acc(number: string, ru: string, domain: AccountDomain = 'credit', desc = ''): AccountRecord {
  return {
    number,
    domain,
    name: { tj: `${ru} tj`, ru, en: `${ru} en` },
    desc: { tj: desc, ru: desc, en: desc },
  }
}

const catalog = Catalog.fromRecords([
  acc('10101', 'Касса - национальная валюта', 'credit', 'Наличность в хранилище'),
  acc('10000', 'Активы'),
  acc('10100', 'Наличность'),
  acc('10105', 'Касса - иностранная валюта'),
  acc('10200', 'Счета в банках'),
  acc('20000', 'Обязательства'),
  acc('110000', 'Краткосрочные активы', 'budget'),
  acc('111000', 'Денежные средства', 'budget'),
  acc('111141', 'Чеки в рублях', 'budget'),
  acc('111140', 'Чеки в иностранной валюте', 'budget'),
])

const numbers = (entries: { account: { number: string } }[]) => entries.map((e) => e.account.number)

describe('иерархия', () => {
  it('выводится из номеров', () => {
    const cash = catalog.find('credit:10101')!
    expect(cash.parent?.account.number).toBe('10100')
    expect(numbers(ancestorsOf(cash))).toEqual(['10000', '10100'])
    expect(cash.depth).toBe(2)
    expect(numbers(catalog.find('credit:10100')!.children)).toEqual(['10101', '10105'])
    expect(catalog.find('credit:20000')!.parent).toBeNull()
    expect(catalog.find('credit:10200')!.parent?.account.number).toBe('10000')
  })

  it('работает для шестизначных бюджетных номеров', () => {
    expect(numbers(ancestorsOf(catalog.find('budget:111141')!))).toEqual(['110000', '111000', '111140'])
  })

  it('счета отсортированы и разделены по планам', () => {
    expect(numbers(catalog.entries('credit'))).toEqual(['10000', '10100', '10101', '10105', '10200', '20000'])
    expect(catalog.entries('budget')).toHaveLength(4)
    expect(catalog.find('credit:111141')).toBeUndefined()
  })

  it('явные родители сохраняют порядок документа', () => {
    const isl = (number: string, ru: string, parent?: string): AccountRecord => ({
      number,
      domain: 'islamic',
      name: { tj: ru, ru, en: ru },
      parent,
    })
    const c = Catalog.fromRecords([
      isl('100000', 'Активы'),
      isl('105000', 'Корсчета', '100000'),
      isl('105100', 'Размещения', '100000'),
      isl('105101', 'Размещения в банках', '105100'),
      isl('109001–109003', 'Мурабаха', '100000'),
      isl('109001', 'Мурабаха А', '109001–109003'),
    ])
    expect(c.find('islamic:105100')!.parent!.account.number).toBe('100000') // не 105000
    expect(numbers(ancestorsOf(c.find('islamic:105101')!))).toEqual(['100000', '105100'])
    expect(c.find('islamic:109001')!.parent!.account.number).toBe('109001–109003')
    expect(numbers(c.entries('islamic'))).toEqual(['100000', '105000', '105100', '105101', '109001–109003', '109001'])
    expect(c.findBySlug('islamic', '109001-109003')?.account.number).toBe('109001–109003')
  })

  it('разделы — счета верхнего уровня', () => {
    expect(numbers(catalog.sections('credit'))).toEqual(['10000', '20000'])
    expect(rootOf(catalog.find('credit:10105')!).account.number).toBe('10000')
  })
})

describe('поиск', () => {
  it('можно ограничить одним разделом', () => {
    expect(numbers(catalog.search('credit', '', 'ru', 'credit:10000').entries)).toEqual([
      '10000',
      '10100',
      '10101',
      '10105',
      '10200',
    ])
    expect(catalog.search('credit', 'Обязательства', 'ru', 'credit:10000').entries).toHaveLength(0)
  })

  it('пустой запрос возвращает все', () => {
    expect(catalog.search('credit', '  ', 'ru').entries).toHaveLength(6)
  })

  it('совпадения по началу номера идут первыми', () => {
    expect(numbers(catalog.search('credit', '101', 'ru').entries)).toEqual(['10100', '10101', '10105'])
  })

  it('совпадения в названии выше совпадений в описании', () => {
    expect(numbers(catalog.search('credit', 'наличность', 'ru').entries)).toEqual(['10100', '10101'])
  })

  it('должны совпасть все слова', () => {
    expect(numbers(catalog.search('credit', 'касса иностранная', 'ru').entries)).toEqual(['10105'])
  })

  it('не различает регистр, ё и таджикские буквы', () => {
    expect(normalize('ЁЛКА')).toBe('елка')
    expect(normalize('Ҳисоби  кӯтоҳмуддат')).toBe('хисоби кутохмуддат')
    expect(normalize('Ҷек Қ Ғ Ӣ')).toBe('чек к г и')
    expect(catalog.search('credit', 'КАССА', 'ru').entries.length).toBeGreaterThan(0)
  })

  it('ищет и на других языках', () => {
    expect(numbers(catalog.search('credit', 'Активы en', 'tj').entries)).toEqual(['10000'])
  })
})

describe('разбор данных', () => {
  it('пропускает записи без номера и с неизвестным планом', () => {
    const accounts = parseRecords([
      { number: '10000', domain: 'credit', name: { tj: 'Дороиҳо', ru: 'Активы', en: 'Assets' } },
      { number: ' 10101 ', domain: 'credit', name: { ru: 'Касса' }, desc: { tj: 'тавсиф' } },
      { number: '', domain: 'credit' },
      { number: '1', domain: 'unknown' },
    ])
    expect(accounts).toHaveLength(2)
    expect(accounts[0]!.name.en).toBe('Assets')
    expect(accounts[1]!.description.tj).toBe('тавсиф')
    expect(accounts[1]!.key).toBe('credit:10101')
  })

  it('диапазон в номере превращается в адрес с дефисом', () => {
    expect(toSlug('10100–10930')).toBe('10100-10930')
  })
})

describe('описание', () => {
  const group = { number: '10100', name: { tj: '', ru: '', en: '' }, description: { tj: 'т', ru: 'р', en: '' } }
  const child = { number: '10101', name: { tj: '', ru: '', en: '' }, description: { tj: '', ru: '', en: '' } }

  it('берется у ближайшей группы, если у счета своего нет', () => {
    const r = resolveDescription(child, [group], 'tj')
    expect(r.text).toBe('т')
    expect(r.group?.number).toBe('10100')
  })

  it('в английском режиме показывается русский текст с пометкой', () => {
    const r = resolveDescription(child, [group], 'en')
    expect(r.text).toBe('р')
    expect(r.inRussian).toBe(true)
  })

  it('подписи разделов без капса и номера части', () => {
    expect(sectionLabel('Часть 2. ОБЯЗАТЕЛЬСТВА')).toBe('Обязательства')
    expect(sectionLabel('Активы')).toBe('Активы')
  })
})
