import type { Language, Localized } from '@/shared/i18n'
import { normalize } from '@/shared/lib'
import type { EntryTopic } from './types'

// Число ищется в начале номера счета, слова — в тексте операции и названиях счетов. Нужны все слова запроса.
export function filterTopics(
  topics: EntryTopic[],
  names: Record<string, Localized>,
  query: string,
  language: Language,
): EntryTopic[] {
  const words = normalize(query).split(' ').filter(Boolean)
  if (words.length === 0) return topics

  return topics
    .map((topic) => ({
      ...topic,
      entries: topic.entries.filter(({ debit, credit, text }) => {
        const accounts = [...debit, ...credit]
        const haystack = normalize([text[language], ...accounts.map((n) => names[n]?.[language] ?? '')].join(' '))
        return words.every((word) =>
          /^\d+$/.test(word) ? accounts.some((n) => n.startsWith(word)) : haystack.includes(word),
        )
      }),
    }))
    .filter((topic) => topic.entries.length > 0)
}
