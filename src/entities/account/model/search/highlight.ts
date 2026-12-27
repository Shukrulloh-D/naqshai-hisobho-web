import { LANGUAGES, type Language } from '@/shared/i18n'
import { normalize } from '@/shared/lib/normalize'
import { descriptionOf } from '../../lib/description'
import type { Entry } from '../types'

export interface Segment {
  text: string
  marked: boolean
}

const BEFORE_MATCH = 24

// Делит текст на совпавшие слова и все остальное.
export function highlight(text: string, marks: ReadonlySet<string>): Segment[] {
  return text
    .split(/([\p{L}\p{N}]+)/u)
    .filter(Boolean)
    .map((part) => ({ text: part, marked: marks.has(normalize(part)) }))
}

export function hasMatch(text: string, marks: ReadonlySet<string>): boolean {
  return marks.size > 0 && highlight(text, marks).some((segment) => segment.marked)
}

// Почему счет найден, если в видимом названии совпадения нет: описание или название на другом языке.
export function matchReason({ account }: Entry, language: Language, marks: ReadonlySet<string>): string | null {
  if (!marks.size || hasMatch(account.name[language], marks)) return null
  const description = descriptionOf(account, language)
  if (hasMatch(description, marks)) return excerpt(description, marks)
  const other = LANGUAGES.find((l) => l !== language && hasMatch(account.name[l], marks))
  return other ? account.name[other] : null
}

// Кусок длинного описания, начиная чуть раньше первого совпадения.
function excerpt(text: string, marks: ReadonlySet<string>): string {
  let position = 0
  for (const segment of highlight(text, marks)) {
    if (segment.marked) break
    position += segment.text.length
  }
  if (position <= BEFORE_MATCH) return text.slice(0, 160)
  const start = text.indexOf(' ', position - BEFORE_MATCH) + 1
  return `…${text.slice(start, start + 160)}`
}
