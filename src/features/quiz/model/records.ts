'use client'

import { ACCOUNT_DOMAINS, oneOf } from '@/shared/config'
import { createStore, useStore } from '@/shared/lib/react'
import { dayNumber, memoryAfter, type MemoryMap } from './memory'
import { QUIZ_MODES, type NumberRange, type QuizConfig } from './types'

export interface QuizResult {
  correct: number
  total: number
}

interface QuizRecords {
  // Лучший результат для каждого набора настроек.
  best: Record<string, QuizResult>
  // Последние настройки — чтобы не выбирать их заново.
  last: Omit<QuizConfig, 'source'> | null
  // Что человек помнит о каждом счете.
  memory: MemoryMap
}

const STORAGE_KEY = 'naqshai-hisobho:quiz'
const store = createStore<QuizRecords>({ best: {}, last: null, memory: {} })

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
    last: validLast
      ? {
          mode: oneOf(QUIZ_MODES, last.mode) ? last.mode : 'train',
          timed: last.timed === true,
          domain: last.domain,
          section: last.section,
          range: parseRange(last.range),
          size: last.size,
        }
      : null,
    memory: parseMemory(data),
  }
}

function parseRange(range: { from?: unknown; to?: unknown } | null | undefined): NumberRange | null {
  const isPart = (value: unknown): value is string => typeof value === 'string' && /^\d*$/.test(value)
  return range && isPart(range.from) && isPart(range.to) && (range.from || range.to) ? { from: range.from, to: range.to } : null
}

// Раньше хранился только список ошибок (mistakes) — переносим его.
export function parseMemory(data: { memory?: unknown; mistakes?: unknown }): MemoryMap {
  const memory: MemoryMap = {}
  if (Array.isArray(data.mistakes)) {
    for (const key of data.mistakes) if (typeof key === 'string') memory[key] = { step: 0, due: 0 }
  }
  for (const [key, value] of Object.entries(data.memory ?? {})) {
    if (Number.isInteger(value?.step) && Number.isInteger(value?.due)) memory[key] = { step: value.step, due: value.due }
  }
  return memory
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.get()))
  } catch {
    // нет доступа к localStorage
  }
}

export function configKey({ mode, domain, section, range, size }: Omit<QuizConfig, 'timed' | 'source'>) {
  const numbers = range ? `|${range.from}-${range.to}` : ''
  return `${mode === 'exam' ? 'exam|' : ''}${domain}|${section ?? '*'}|${size}${numbers}`
}

const ratio = (r: QuizResult) => r.correct / r.total

export function useQuizRecords() {
  return useStore(store)
}

export const quizRecords = {
  rememberConfig({ mode, timed, domain, section, range, size }: QuizConfig) {
    store.set((r) => ({ ...r, last: { mode, timed, domain, section, range, size } }))
    save()
  },
  recordAnswer(key: string, right: boolean, hinted: boolean) {
    store.set((r) => {
      const next = memoryAfter(r.memory[key], right, hinted, dayNumber())
      return next ? { ...r, memory: { ...r.memory, [key]: next } } : r
    })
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
