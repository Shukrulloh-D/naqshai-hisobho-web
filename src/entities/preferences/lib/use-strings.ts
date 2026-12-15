'use client'

import { STRINGS, type Language, type Strings } from '@/shared/i18n'
import { usePreferences } from '../model/store'

/** Тексты интерфейса на выбранном языке. */
export function useStrings(): { strings: Strings; language: Language } {
  const { language } = usePreferences()
  return { strings: STRINGS[language], language }
}
