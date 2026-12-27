import { describe, expect, it } from 'vitest'
import { configKey, parseMemory } from './records'

describe('parseMemory', () => {
  it('переносит старый список ошибок', () => {
    expect(parseMemory({ mistakes: ['a', 5] })).toEqual({ a: { step: 0, due: 0 } })
  })

  it('отбрасывает испорченные записи', () => {
    expect(parseMemory({ memory: { a: { step: 1, due: 9 }, b: null, c: { step: 'x' } } })).toEqual({ a: { step: 1, due: 9 } })
    expect(parseMemory({})).toEqual({})
  })
})

it('у экзамена свои рекорды, ключ тренировки прежний', () => {
  const config = { domain: 'credit', section: null, range: null, size: 10 } as const
  expect(configKey({ ...config, mode: 'train' })).toBe('credit|*|10')
  expect(configKey({ ...config, mode: 'exam' })).toBe('exam|credit|*|10')
})
