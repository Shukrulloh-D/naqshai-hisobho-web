import type { AccountDomain } from '@/shared/config'

export const QUIZ_SIZES = [10, 20, 30, 50] as const

// «Все» предлагаем, только если счетов не больше: длиннее за один раз не пройти.
export const MAX_QUIZ_SIZE = 100

// О каких счетах спрашивать: обо всех, о тех, где человек ошибался, или об избранных.
export type QuizSource = 'all' | 'mistakes' | 'favorites'

// Сложность пользователь не выбирает: она подстраивается по ответам, см. levelAfter.
export const QUIZ_LEVELS = ['easy', 'normal', 'hard'] as const
export type QuizLevel = (typeof QUIZ_LEVELS)[number]

export interface QuizConfig {
  domain: AccountDomain
  section: string | null
  source: QuizSource
  size: number
}

// name — дан номер, выбрать название; number — дано название, выбрать номер.
export interface Question {
  kind: 'name' | 'number'
  key: string
  // Варианты для каждого уровня: какой понадобится, станет ясно, когда дойдем до вопроса.
  options: Record<QuizLevel, string[]>
}
