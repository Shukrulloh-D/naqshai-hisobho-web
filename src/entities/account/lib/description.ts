import type { Language, Localized, Strings } from '@/shared/i18n'

/** Минимум данных о счете, нужный для описания (подходит и для Account, и для DTO страницы). */
export interface Describable {
  number: string
  name: Localized
  description: Localized
}

/** Описание на языке; для английского, где нет официального текста, — русский оригинал. */
export function descriptionOf(account: Describable, language: Language): string {
  const own = account.description[language]
  if (own !== '') return own
  return language === 'en' ? account.description.ru : ''
}

export interface ResolvedDescription {
  text: string
  /** Группа, чье описание показано, если у самого счета своего нет. */
  describedBy: Describable | null
  /** В английском режиме показан русский текст — нужна пометка. */
  shownInRussian: boolean
}

/** У счетов без собственного текста показывается описание ближайшей группы, у которой он есть. */
export function resolveDescription(
  account: Describable,
  ancestors: readonly Describable[],
  language: Language,
): ResolvedDescription {
  const own = descriptionOf(account, language)
  const describedBy = own !== '' ? null : (ancestors.findLast((a) => descriptionOf(a, language) !== '') ?? null)
  const text = own || (describedBy ? descriptionOf(describedBy, language) : '')
  const source = describedBy ?? account
  return { text, describedBy, shownInRussian: language === 'en' && text !== '' && source.description.en === '' }
}

/** Текст для «Копировать» / «Поделиться». */
export function shareText(account: Describable, language: Language, strings: Strings): string {
  const head = `${strings.account} ${account.number} — ${account.name[language]}`
  const description = descriptionOf(account, language)
  return description ? `${head}\n\n${description}` : head
}

/** «Часть 2. ОБЯЗАТЕЛЬСТВА» → «Обязательства»: чипам нужны короткие спокойные подписи. */
export function sectionLabel(name: string): string {
  const dot = name.indexOf('. ')
  const text = (dot >= 0 ? name.slice(dot + 2) : name).trim()
  if (text.length > 1 && text.toUpperCase() === text && text.toLowerCase() !== text) {
    const lower = text.toLowerCase()
    return lower.charAt(0).toUpperCase() + lower.slice(1)
  }
  return text
}
