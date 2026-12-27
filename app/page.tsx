import type { Metadata } from 'next'
import { planCounts, readCatalog } from '@/entities/account/server'
import { Landing, type LandingAccount } from '@/widgets/landing'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const PAGE_ROWS = 9
const QUIZ_NUMBERS = ['10000', '20000', '30000', '40000']
const QUIZ_ANSWER = '30000'

export default async function HomePage() {
  const catalog = await readCatalog()
  const credit = catalog.entries('credit')
  const pick = ({ account: { number, name } }: (typeof credit)[number]): LandingAccount => ({ number, name })
  // Все цифры и примеры берутся из данных при сборке: обновились данные — обновился и лендинг.
  const answer = catalog.findBySlug('credit', QUIZ_ANSWER)
  return (
    <Landing
      counts={planCounts(catalog)}
      rows={credit.slice(0, PAGE_ROWS).map(pick)}
      question={answer && { answer: pick(answer), options: QUIZ_NUMBERS }}
    />
  )
}
