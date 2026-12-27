import type { Catalog } from '@/entities/account'
import type { QuizState } from './session'

// Начатый тест переживает обновление страницы и выгрузку вкладки телефоном.
const STORAGE_KEY = 'naqshai-hisobho:quiz-session'

export function saveSession(state: QuizState) {
  try {
    if (state.step === 'play' || state.step === 'cards') sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    else sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // нет доступа к sessionStorage
  }
}

export function restoreSession(catalog: Catalog): QuizState {
  try {
    const state = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as QuizState | null
    if (state && (state.step === 'play' || state.step === 'cards')) {
      // Справочник мог обновиться: тест со счетом, которого больше нет, не продолжить.
      const keys = state.questions.flatMap((q) => [q.key, ...Object.values(q.options).flat()])
      if (state.config.mode && keys.length > 0 && keys.every((key) => catalog.find(key))) return state
    }
  } catch {
    // испорченная запись — начинаем заново
  }
  return { step: 'setup' }
}
