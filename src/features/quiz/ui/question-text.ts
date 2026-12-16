import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import type { Question } from '../model/types'

// Подписи вариантов на текущем языке: если язык сменить посреди теста, подписи переведутся.
export function useQuestionText(catalog: Catalog) {
  const { language } = useStrings()
  const account = (key: string) => catalog.find(key)!.account

  return {
    label: (kind: Question['kind'], key: string) => (kind === 'name' ? account(key).name[language] : account(key).number),
  }
}
