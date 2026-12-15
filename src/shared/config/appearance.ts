export const THEME_MODES = ['system', 'light', 'dark'] as const
export type ThemeMode = (typeof THEME_MODES)[number]

/** Размер текста: множитель к шрифту браузера (как TextSize в Android-версии). */
export const TEXT_SIZES = ['normal', 'large', 'largest'] as const
export type TextSize = (typeof TEXT_SIZES)[number]

export const TEXT_SCALE: Record<TextSize, number> = {
  normal: 1,
  large: 1.15,
  largest: 1.3,
}
