import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import type { Question } from '../model/types'

// Текст вопроса и вариантов на текущем языке: если язык сменить посреди теста, тексты переведутся.
export function useQuestionText(catalog: Catalog) {
  const { strings, language } = useStrings()
  const account = (key: string) => catalog.find(key)!.account

  return {
    prompt: (q: Question) =>
      q.kind === 'name' ? strings.quizAskName(account(q.key).number) : strings.quizAskNumber(account(q.key).name[language]),
    label: (kind: Question['kind'], key: string) => (kind === 'name' ? account(key).name[language] : account(key).number),
  }
}
