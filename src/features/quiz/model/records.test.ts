import { describe, expect, it } from 'vitest'
import { mistakesAfter } from './records'

describe('mistakesAfter', () => {
  it('ошибка запоминается один раз', () => {
    expect(mistakesAfter([], 'a', false, false)).toEqual(['a'])
    expect(mistakesAfter(['a'], 'a', false, false)).toEqual(['a'])
  })

  it('верный ответ убирает счет, с подсказкой — нет', () => {
    expect(mistakesAfter(['a', 'b'], 'a', true, false)).toEqual(['b'])
    expect(mistakesAfter(['a', 'b'], 'a', true, true)).toEqual(['a', 'b'])
  })
})
