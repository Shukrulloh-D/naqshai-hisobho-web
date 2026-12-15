'use client'

import { useEffect } from 'react'
import { LANGUAGE_HTML_CODE } from '@/shared/i18n'
import { usePreferences } from '../model/store'

/** Переносит настройки на <html>: язык, тему, размер шрифта. Ничего не рисует. */
export function PreferencesSync() {
  const { language, theme, textSize } = usePreferences()

  useEffect(() => {
    const html = document.documentElement
    html.lang = LANGUAGE_HTML_CODE[language]
    if (theme === 'system') delete html.dataset.theme
    else html.dataset.theme = theme
    if (textSize === 'normal') delete html.dataset.textSize
    else html.dataset.textSize = textSize
    // React уже отрисовал страницу на нужном языке — можно показывать.
    delete html.dataset.hydrating
  }, [language, theme, textSize])

  return null
}
