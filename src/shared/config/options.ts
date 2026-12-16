export const ACCOUNT_DOMAINS = ['credit', 'islamic', 'business', 'budget'] as const
export type AccountDomain = (typeof ACCOUNT_DOMAINS)[number]

export const THEME_MODES = ['system', 'light', 'dark'] as const
export type ThemeMode = (typeof THEME_MODES)[number]

export const TEXT_SIZES = ['normal', 'large', 'largest'] as const
export type TextSize = (typeof TEXT_SIZES)[number]

export function oneOf<T extends string>(values: readonly T[], value: unknown): value is T {
  return (values as readonly unknown[]).includes(value)
}

export const QUIZ_MODES = ['mixed', 'name', 'number'] as const
export type QuizMode = (typeof QUIZ_MODES)[number]

export const QUIZ_LEVELS = ['easy', 'normal', 'hard'] as const
export type QuizLevel = (typeof QUIZ_LEVELS)[number]
