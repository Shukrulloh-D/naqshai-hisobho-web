import { HTML_LANG } from '@/shared/i18n'
import { DEFAULT_PREFERENCES, STORAGE_KEY } from '../model/schema'

// Выполняется в <head> до первой отрисовки: тема и размер шрифта без «мигания».
// HTML отрендерен на таджикском; при другом языке страница скрыта, пока React ее не перерисует
// (PreferencesSync снимает data-hydrating, таймер — страховка, если JS не загрузился).
export const BOOT_SCRIPT = `(() => {
  const html = document.documentElement
  let p = {}
  try { p = JSON.parse(localStorage.getItem('${STORAGE_KEY}')) || {} } catch {}
  if (p.theme === 'light' || p.theme === 'dark') html.dataset.theme = p.theme
  if (p.textSize === 'large' || p.textSize === 'largest') html.dataset.textSize = p.textSize
  const lang = ${JSON.stringify(HTML_LANG)}[p.language]
  if (lang && p.language !== '${DEFAULT_PREFERENCES.language}') {
    html.lang = lang
    html.dataset.hydrating = ''
    setTimeout(() => delete html.dataset.hydrating, 3000)
  }
})()`
