import type { QuizSource } from './types'

// Что человек помнит о счете. Ступень 0 — ошибся; с каждым верным ответом в срок ступень растет,
// и счет возвращается на повторение все реже (метод Лейтнера, как в карточках Anki).
export interface Memory {
  step: number
  // День, когда пора повторить: число суток с 1970 года по местному времени.
  due: number
}

export type MemoryMap = Record<string, Memory>

const INTERVAL_DAYS = [0, 1, 3, 7, 16, 35, 90]

export function dayNumber(date = new Date()) {
  return Math.floor((date.getTime() - date.getTimezoneOffset() * 60_000) / 86_400_000)
}

export function memoryAfter(memory: Memory | undefined, right: boolean, hinted: boolean, today: number): Memory | undefined {
  if (!right) return { step: 0, due: today }
  if (hinted) return memory
  // Повторять раньше срока можно, но это еще не значит, что счет запомнился надолго.
  if (memory && memory.step > 0 && memory.due > today) return memory
  const step = Math.min((memory?.step ?? 0) + 1, INTERVAL_DAYS.length - 1)
  return { step, due: today + INTERVAL_DAYS[step]! }
}

export const isLearned = (memory: Memory | undefined) => !!memory && memory.step > 0

export function matchesSource(source: QuizSource, key: string, memory: MemoryMap, favorites: readonly string[], today: number) {
  const m = memory[key]
  switch (source) {
    case 'all':
      return true
    case 'new':
      return !m
    case 'mistakes':
      return m?.step === 0
    case 'review':
      return isLearned(m) && m!.due <= today
    case 'favorites':
      return favorites.includes(key)
  }
}
