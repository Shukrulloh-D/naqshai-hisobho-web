'use client'

import { useEffect } from 'react'
import { HTML_LANG } from '@/shared/i18n'
import { usePreferences } from '../model/store'

export function PreferencesSync() {
  const { language, theme, textSize } = usePreferences()

  useEffect(() => {
    const html = document.documentElement
    html.lang = HTML_LANG[language]
    setAttr(html, 'theme', theme === 'system' ? null : theme)
    setAttr(html, 'textSize', textSize === 'normal' ? null : textSize)
    delete html.dataset.hydrating
  }, [language, theme, textSize])

  return null
}

function setAttr(el: HTMLElement, name: string, value: string | null) {
  if (value === null) delete el.dataset[name]
  else el.dataset[name] = value
}
