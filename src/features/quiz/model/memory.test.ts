import { describe, expect, it } from 'vitest'
import { dayNumber, matchesSource, memoryAfter, type Memory, type MemoryMap } from './memory'
import { QUIZ_SOURCES } from './types'

const TODAY = 100

describe('memoryAfter', () => {
  it('ошибка возвращает счет в начало', () => {
    expect(memoryAfter({ step: 4, due: 120 }, false, false, TODAY)).toEqual({ step: 0, due: TODAY })
    expect(memoryAfter(undefined, false, true, TODAY)).toEqual({ step: 0, due: TODAY })
  })

  it('верные ответы в срок отодвигают повторение все дальше', () => {
    let memory: Memory | undefined
    let today = TODAY
    const gaps = []
    for (let i = 0; i < 8; i++) {
      memory = memoryAfter(memory, true, false, today)!
      gaps.push(memory.due - today)
      today = memory.due
    }
    expect(gaps).toEqual([1, 3, 7, 16, 35, 90, 90, 90])
  })

  it('верный ответ раньше срока или с подсказкой ничего не меняет', () => {
    const memory = { step: 2, due: TODAY + 1 }
    expect(memoryAfter(memory, true, false, TODAY)).toBe(memory)
    expect(memoryAfter({ step: 0, due: TODAY }, true, true, TODAY)).toEqual({ step: 0, due: TODAY })
    expect(memoryAfter(undefined, true, true, TODAY)).toBeUndefined()
  })
})

describe('matchesSource', () => {
  const memory: MemoryMap = { wrong: { step: 0, due: TODAY }, due: { step: 2, due: TODAY }, later: { step: 1, due: TODAY + 1 } }
  const keys = ['new', 'wrong', 'due', 'later']
  it.each([
    ['all', keys],
    ['new', ['new']],
    ['mistakes', ['wrong']],
    ['review', ['due']],
    ['favorites', ['later']],
  ] as const)('%s', (source, expected) => {
    expect(QUIZ_SOURCES).toContain(source)
    expect(keys.filter((k) => matchesSource(source, k, memory, ['later'], TODAY))).toEqual(expected)
  })
})

it('dayNumber меняется в местную полночь', () => {
  const evening = new Date(2026, 11, 27, 23, 59)
  const morning = new Date(2026, 11, 28, 0, 1)
  expect(dayNumber(morning) - dayNumber(evening)).toBe(1)
})
