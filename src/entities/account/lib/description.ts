import type { Language, Localized, Strings } from '@/shared/i18n'

interface Describable {
  number: string
  name: Localized
  description: Localized
}

// Официального английского текста нет — показываем русский.
export function descriptionOf(account: Describable, language: Language): string {
  return account.description[language] || (language === 'en' ? account.description.ru : '')
}

// Счет без своего описания показывает описание ближайшей группы, у которой оно есть.
export function resolveDescription(account: Describable, ancestors: Describable[], language: Language) {
  const own = descriptionOf(account, language)
  const group = own ? null : (ancestors.findLast((a) => descriptionOf(a, language)) ?? null)
  const text = own || (group ? descriptionOf(group, language) : '')
  const inRussian = language === 'en' && !!text && !(group ?? account).description.en
  return { text, group, inRussian }
}

export function shareText(account: Describable, language: Language, strings: Strings): string {
  const title = `${strings.account} ${account.number} — ${account.name[language]}`
  const description = descriptionOf(account, language)
  return description ? `${title}\n\n${description}` : title
}

// «Часть 2. ОБЯЗАТЕЛЬСТВА» → «Обязательства»
export function sectionLabel(name: string): string {
  const text = name.includes('. ') ? name.slice(name.indexOf('. ') + 2) : name
  if (text === text.toUpperCase() && text !== text.toLowerCase()) {
    return text.charAt(0) + text.slice(1).toLowerCase()
  }
  return text
}
