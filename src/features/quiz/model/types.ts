import type { AccountDomain, QuizMode } from '@/shared/config'

export const QUIZ_SIZES = [10, 20, 30, 50] as const

export interface QuizConfig {
  domain: AccountDomain
  section: string | null
  mode: QuizMode
  size: number
}

// name — дан номер, выбрать название; number — дано название, выбрать номер.
export interface Question {
  kind: 'name' | 'number'
  key: string
  options: string[]
}
