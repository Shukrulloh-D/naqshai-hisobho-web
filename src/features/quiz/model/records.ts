'use client'

import { ACCOUNT_DOMAINS, oneOf } from '@/shared/config'
import { createStore, useStore } from '@/shared/lib/react'
import type { QuizConfig } from './types'

export interface QuizResult {
  correct: number
  total: number
}

interface QuizRecords {
  // Лучший результат для каждого набора настроек.
  best: Record<string, QuizResult>
  // Последние настройки — чтобы не выбирать их заново.
  last: Pick<QuizConfig, 'domain' | 'section' | 'size'> | null
  // Счета, где человек ошибся; верный ответ без подсказки убирает счет отсюда.
  mistakes: string[]
}

const STORAGE_KEY = 'naqshai-hisobho:quiz'
const store = createStore<QuizRecords>({ best: {}, last: null, mistakes: [] })

if (typeof window !== 'undefined') {
  try {
    store.set(parse(localStorage.getItem(STORAGE_KEY)))
  } catch {
    // нет доступа к localStorage
  }
}

function parse(json: string | null): QuizRecords {
  const data = JSON.parse(json ?? '{}') ?? {}
  const last = data.last
  const validLast =
    last &&
    oneOf(ACCOUNT_DOMAINS, last.domain) &&
    Number.isInteger(last.size) &&
    last.size > 0 &&
    (last.section === null || typeof last.section === 'string')
  return {
    best: typeof data.best === 'object' && data.best ? data.best : {},
    last: validLast ? { domain: last.domain, section: last.section, size: last.size } : null,
    mistakes: Array.isArray(data.mistakes) ? data.mistakes.filter((key: unknown) => typeof key === 'string') : [],
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.get()))
  } catch {
    // нет доступа к localStorage
  }
}

export function configKey({ domain, section, size }: Pick<QuizConfig, 'domain' | 'section' | 'size'>) {
  return `${domain}|${section ?? '*'}|${size}`
}

export function mistakesAfter(mistakes: string[], key: string, right: boolean, hinted: boolean): string[] {
  if (!right) return mistakes.includes(key) ? mistakes : [...mistakes, key]
  return hinted ? mistakes : mistakes.filter((k) => k !== key)
}

const ratio = (r: QuizResult) => r.correct / r.total

export function useQuizRecords() {
  return useStore(store)
}

export const quizRecords = {
  rememberConfig({ domain, section, size }: QuizConfig) {
    store.set((r) => ({ ...r, last: { domain, section, size } }))
    save()
  },
  recordAnswer(key: string, right: boolean, hinted: boolean) {
    store.set((r) => ({ ...r, mistakes: mistakesAfter(r.mistakes, key, right, hinted) }))
    save()
  },
  // true — побит прошлый рекорд; первый результат рекордом не считается.
  submit(config: QuizConfig, result: QuizResult): boolean {
    const key = configKey(config)
    const best = store.get().best[key]
    const isBetter = !best || ratio(result) > ratio(best) || (ratio(result) === ratio(best) && result.total > best.total)
    if (isBetter) {
      store.set((r) => ({ ...r, best: { ...r.best, [key]: result } }))
      save()
    }
    return isBetter && best !== undefined
  },
}
