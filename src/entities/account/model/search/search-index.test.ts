import { describe, expect, it } from 'vitest'
import type { AccountDomain } from '@/shared/config'
import type { Language } from '@/shared/i18n'
import { Catalog } from '../catalog'
import { matchReason } from './highlight'
import { stemOf, typoDistance } from './text'

function acc(number: string, ru: string, tj: string, en: string, desc = '', domain: AccountDomain = 'business') {
  return { number, domain, name: { tj, ru, en }, desc: { tj: '', ru: desc, en: '' } }
}

const catalog = Catalog.fromRecords([
  acc('10100', 'Денежные средства в кассе', 'Воситаҳои пулӣ дар хазина', 'Cash on hand'),
  acc('10110', 'Денежные средства в национальной валюте', 'Воситаҳои пулӣ бо асъори миллӣ', 'Cash in national currency'),
  acc('10760', 'Топливо', 'Сӯзишворӣ', 'Fuel'),
  acc('11050', 'Транспортные средства', 'Воситаҳои нақлиёт', 'Vehicles', 'Автомобили, купленные для перевозок'),
  acc('22210', 'Зарплата к выплате', 'Музди меҳнати пардохтшаванда', 'Wages payable'),
  acc('22310', 'Налог на прибыль к оплате', 'Андоз аз фоидаи барои пардохт', 'Profit tax payable'),
  acc('22320', 'НДС к оплате', 'Андоз аз арзиши иловагӣ барои пардохт', 'VAT payable'),
  acc('55310', 'Расходы на оплату труда', 'Хароҷоти музди меҳнат', 'Staff costs'),
  acc('55318', 'Командировочные расходы', 'Хароҷоти сафари хизматӣ', 'Business travel expenses'),
  acc('55326', 'Коммуникационные расходы', 'Хароҷоти коммуникатсионӣ (алоқа)', 'Communication expenses'),
])

const search = (query: string, language: Language = 'ru') =>
  catalog.search('business', query, language).entries.map((e) => e.account.number)

describe('умный поиск', () => {
  it.each([
    ['другое окончание', 'касса', '10100'],
    ['другой суффикс', 'командировка', '55318'],
    ['опечатка', 'камандировка', '55318'],
    ['опечатка в одном из слов', 'налог на прибль', '22310'],
    ['буквы местами', 'зарлпата', '22210'],
    ['не та раскладка', 'rfccf', '10100'],
    ['русский вместо английской раскладки', 'агуд', '10760'],
    ['латиница', 'zarplata', '22210'],
    ['таджикский без особых букв', 'сузишвори', '10760'],
    ['таджикский латиницей', 'andoz foida', '22310'],
    ['синоним', 'бензин', '10760'],
    ['синоним на таджикском', 'маош', '22210'],
    ['синоним с опечаткой', 'интирнет', '55326'],
    ['сокращение', 'з/п', '22210'],
    ['фраза', 'куда записать бензин', '10760'],
    ['слово вместе с номером', 'расходы 55326', '55326'],
    ['длинный лицевой счет', '10110972000123', '10110'],
  ])('%s: «%s»', (_, query, number) => {
    expect(search(query)[0]).toBe(number)
  })

  it('синоним из нескольких слов находит разные названия', () => {
    expect(search('заработная плата')).toEqual(expect.arrayContaining(['22210', '55310']))
  })

  it('совпадение в названии выше синонима и описания', () => {
    expect(search('топливо')).toEqual(['10760'])
    expect(search('автомобили')).toEqual(['11050'])
  })

  it('на бессмыслицу ничего не выдумывает', () => {
    expect(search('ыыыыы')).toEqual([])
    expect(search('qwerty')).toEqual([])
    expect(search('!!!')).toEqual([])
  })

  it('объясняет совпадение, которого не видно в названии', () => {
    const byDescription = catalog.search('business', 'перевозок', 'ru')
    expect(matchReason(byDescription.entries[0]!, 'ru', byDescription.marks)).toContain('перевозок')
    const byOtherName = catalog.search('business', 'communication', 'ru')
    expect(matchReason(byOtherName.entries[0]!, 'ru', byOtherName.marks)).toBe('Communication expenses')
    const byName = catalog.search('business', 'топливо', 'ru')
    expect(matchReason(byName.entries[0]!, 'ru', byName.marks)).toBeNull()
  })
})

describe('слова', () => {
  it('основа не зависит от окончания', () => {
    expect(new Set(['касса', 'кассе', 'кассу', 'кассы'].map((w) => stemOf(w, 'ru'))).size).toBe(1)
    expect(stemOf('хисобхои', 'tj')).toBe(stemOf('хисоб', 'tj'))
  })

  it('считает опечатки, перестановка — одна', () => {
    expect(typoDistance('налок', 'налог', 1)).toBe(1)
    expect(typoDistance('зарлпата', 'зарплата', 2)).toBe(1)
    expect(typoDistance('банк', 'касса', 1)).toBe(Infinity)
  })
})
