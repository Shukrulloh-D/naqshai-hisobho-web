import type { Entry } from '@/entities/account'
import { rootOf } from '@/entities/account'
import type { Localized } from '@/shared/i18n'

// Короткое объяснение раздела обычными словами. Это наш текст, не официальный.
const PLAIN = {
  assets: {
    tj: 'Дороиҳо — он чизест, ки ташкилот дорад: пул, бино, қарзи дигарон ба он.',
    ru: 'Активы — это то, что есть у организации: деньги, здания, долги других перед ней.',
    en: 'Assets are what the organization has: money, buildings, debts owed to it.',
  },
  liabilities: {
    tj: 'Ӯҳдадориҳо — он чизест, ки ташкилот аз дигарон қарздор аст.',
    ru: 'Обязательства — это то, что организация должна другим.',
    en: 'Liabilities are what the organization owes to others.',
  },
  capital: {
    tj: 'Сармоя — он чизест, ки баъди пардохти ҳамаи қарзҳо ба ташкилот мемонад.',
    ru: 'Капитал — это то, что останется у организации, если вернуть все долги.',
    en: 'Capital is what the organization keeps after paying all its debts.',
  },
  income: {
    tj: 'Даромад — он чизест, ки ташкилот дар як давра ба даст овардааст.',
    ru: 'Доходы — это то, что организация получила за период.',
    en: 'Income is what the organization has earned over a period.',
  },
  expenses: {
    tj: 'Хароҷот — он чизест, ки ташкилот барои кори худ сарф кардааст.',
    ru: 'Расходы — это то, что организация потратила на свою работу.',
    en: 'Expenses are what the organization has spent to do its work.',
  },
  offBalance: {
    tj: 'Ҳисобҳои ғайритавозунӣ — баҳисобгирии он чизҳое, ки ба тавозун дохил намешаванд, масалан кафолатҳо.',
    ru: 'Внебалансовые счета — это учёт того, что не входит в баланс, например гарантий.',
    en: 'Off-balance accounts track what is not part of the balance sheet, such as guarantees.',
  },
  nonOperating: {
    tj: 'Ин ҷо даромаду хароҷот аз фаъолияти ғайриасосӣ ҳисоб карда мешаванд.',
    ru: 'Здесь доходы и расходы не от основной деятельности.',
    en: 'Income and expenses that do not come from the main activity.',
  },
  summary: {
    tj: 'Дар охири давра даромаду хароҷот ин ҷо ҷамъ мешаванд, то фоида ё зарар маълум шавад.',
    ru: 'Сюда в конце периода собирают доходы и расходы, чтобы узнать прибыль или убыток.',
    en: 'At the end of a period, income and expenses are gathered here to find the profit or loss.',
  },
} satisfies Record<string, Localized>

// Первая цифра номера — раздел плана.
const COMMON = { 1: 'assets', 2: 'liabilities', 3: 'capital', 4: 'income', 5: 'expenses' } as const
const BY_DOMAIN: Record<string, Record<string, keyof typeof PLAIN>> = {
  credit: { ...COMMON, 9: 'offBalance' },
  islamic: { ...COMMON, 9: 'offBalance' },
  business: { ...COMMON, 6: 'nonOperating', 7: 'summary' },
  budget: { ...COMMON, 6: 'summary', 7: 'offBalance' },
}

export function plainWords(entry: Entry): Localized | null {
  const { domain, number } = rootOf(entry).account
  const topic = BY_DOMAIN[domain]?.[number[0]!]
  return topic ? PLAIN[topic] : null
}
