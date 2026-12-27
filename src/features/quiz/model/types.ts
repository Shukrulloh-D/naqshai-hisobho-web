import type { AccountDomain } from '@/shared/config'

export const QUIZ_SIZES = [10, 20, 30, 50] as const

// «Все» предлагаем, только если счетов не больше: длиннее за один раз не пройти.
export const MAX_QUIZ_SIZE = 100

// train — ответ сразу; exam — ответы и оценка в конце; cards — вспомнить и перевернуть.
export const QUIZ_MODES = ['train', 'exam', 'cards'] as const
export type QuizMode = (typeof QUIZ_MODES)[number]

// О каких счетах спрашивать, см. matchesSource.
export const QUIZ_SOURCES = ['all', 'new', 'mistakes', 'review', 'favorites'] as const
export type QuizSource = (typeof QUIZ_SOURCES)[number]

// Сложность пользователь не выбирает: она подстраивается по ответам, см. levelAfter.
export const QUIZ_LEVELS = ['easy', 'normal', 'hard'] as const
export type QuizLevel = (typeof QUIZ_LEVELS)[number]

// Номера «от» и «до»; пустая строка — без границы. Можно ввести начало номера, см. inRange.
export interface NumberRange {
  from: string
  to: string
}

export interface QuizConfig {
  mode: QuizMode
  // Экзамен на время, см. examMinutes.
  timed: boolean
  domain: AccountDomain
  section: string | null
  range: NumberRange | null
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
