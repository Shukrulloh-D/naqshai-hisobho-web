import type { Metadata } from 'next'
import { readCatalog } from '@/entities/account/server'
import { ENTRY_TOPICS } from '@/entities/journal-entry'
import type { Localized } from '@/shared/i18n'
import { JournalEntries } from '@/widgets/journal-entries'

export const metadata: Metadata = {
  title: 'Навиштҳои муҳосибӣ · Проводки',
  description:
    'Типовые бухгалтерские проводки предприятий Таджикистана: дебет и кредит по методическим указаниям Минфина (распоряжение №41).',
  alternates: { canonical: '/entries/' },
}

export default async function EntriesPage() {
  const catalog = await readCatalog()
  const names: Record<string, Localized> = {}
  for (const { debit, credit } of ENTRY_TOPICS.flatMap((topic) => topic.entries)) {
    for (const number of [...debit, ...credit]) {
      const entry = catalog.findBySlug('business', number)
      // Счет пропал из плана — сборка падает, а не публикует битую ссылку.
      if (!entry) throw new Error(`Проводки: в плане предприятий нет счета ${number}`)
      names[number] = entry.account.name
    }
  }
  return <JournalEntries names={names} />
}
