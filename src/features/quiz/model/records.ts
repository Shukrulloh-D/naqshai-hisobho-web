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
  last: QuizConfig | null
}

const STORAGE_KEY = 'naqshai-hisobho:quiz'
const store = createStore<QuizRecords>({ best: {}, last: null })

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
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.get()))
  } catch {
    // нет доступа к localStorage
  }
}

export function configKey({ domain, section, size }: QuizConfig) {
  return `${domain}|${section ?? '*'}|${size}`
}

const ratio = (r: QuizResult) => r.correct / r.total

export function useQuizRecords() {
  return useStore(store)
}

export const quizRecords = {
  rememberConfig(config: QuizConfig) {
    store.set((r) => ({ ...r, last: config }))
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
