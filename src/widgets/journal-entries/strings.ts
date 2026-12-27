import type { Language } from '@/shared/i18n'

interface EntryStrings {
  title: string
  lead: string
  search: string
  operation: string
  debit: string
  credit: string
  page: (n: number) => string
  nothingFound: string
  source: string
  note: string
}

export const ENTRY_STRINGS: Record<Language, EntryStrings> = {
  tj: {
    title: 'Навиштҳои муҳосибӣ',
    lead: 'Дебет ва кредити амалиёти маъмулии корхонаҳо.',
    search: 'Амалиёт ё рақами ҳисоб',
    operation: 'Амалиёт',
    debit: 'Дебет',
    credit: 'Кредит',
    page: (n) => `саҳ. ${n}`,
    nothingFound: 'Чизе ёфт нашуд',
    source: 'Манбаъ: Вазорати молия, фармоиши №41, дастури методӣ (PDF)',
    note: 'Матни амалиёт кӯтоҳ карда шудааст. Агар дар сутун якчанд ҳисоб бошад, мувофиқашро интихоб кунед.',
  },
  ru: {
    title: 'Проводки',
    lead: 'Дебет и кредит типовых операций предприятия.',
    search: 'Операция или номер счёта',
    operation: 'Операция',
    debit: 'Дебет',
    credit: 'Кредит',
    page: (n) => `с. ${n}`,
    nothingFound: 'Ничего не найдено',
    source: 'Источник: Минфин, распоряжение №41, методические указания (PDF)',
    note: 'Описания операций сокращены. Если в столбце несколько счетов, выберите подходящий.',
  },
  en: {
    title: 'Journal entries',
    lead: 'Debit and credit for typical business transactions.',
    search: 'Transaction or account number',
    operation: 'Transaction',
    debit: 'Debit',
    credit: 'Credit',
    page: (n) => `p. ${n}`,
    nothingFound: 'Nothing found',
    source: 'Source: Ministry of Finance, Order No. 41, guidance (PDF, in Tajik and Russian)',
    note: 'Descriptions are shortened and translated by us. Where a column lists several accounts, choose the one that fits.',
  },
}
