import { describe, expect, it } from 'vitest'
import { countCorrect, pickHidden, quizReducer, type QuizState } from './session'
import type { Question } from './types'

const config = { domain: 'credit', section: null, mode: 'mixed', level: 'easy', size: 10 } as const
const questions: Question[] = [
  { kind: 'name', key: 'a', options: ['a', 'b', 'c', 'd'] },
  { kind: 'number', key: 'b', options: ['a', 'b', 'c', 'd'] },
]

describe('quizReducer', () => {
  it('ответ можно дать один раз, дальше — только после ответа', () => {
    let s: QuizState = quizReducer({ step: 'setup' }, { type: 'start', config, questions, now: 0 })
    s = quizReducer(s, { type: 'next' })
    expect(s.step === 'play' && s.index).toBe(0)
    s = quizReducer(s, { type: 'answer', key: 'c' })
    s = quizReducer(s, { type: 'answer', key: 'a' })
    expect(s.step === 'play' && s.answers).toEqual(['c'])
    s = quizReducer(s, { type: 'next' })
    s = quizReducer(s, { type: 'answer', key: 'b' })
    s = quizReducer(s, { type: 'finish', newBest: true, now: 90_000 })
    expect(s.step).toBe('result')
    expect(s.step === 'result' && countCorrect(s.questions, s.answers)).toBe(1)
    expect(s.step === 'result' && s.finishedAt - s.startedAt).toBe(90_000)
  })

  it('подсказка — одна на вопрос и только до ответа', () => {
    let s: QuizState = quizReducer({ step: 'setup' }, { type: 'start', config, questions, now: 0 })
    s = quizReducer(s, { type: 'hint', hide: ['c', 'd'] })
    s = quizReducer(s, { type: 'hint', hide: ['b', 'c'] })
    expect(s.step === 'play' && s.hidden).toEqual({ 0: ['c', 'd'] })
    s = quizReducer(s, { type: 'answer', key: 'a' })
    s = quizReducer(s, { type: 'next' })
    s = quizReducer(s, { type: 'answer', key: 'b' })
    s = quizReducer(s, { type: 'hint', hide: ['a', 'c'] })
    expect(s.step === 'play' && s.hidden[1]).toBeUndefined()
  })
})

describe('pickHidden', () => {
  it('убирает два неверных варианта, верный остается', () => {
    for (let i = 0; i < 20; i++) {
      const hidden = pickHidden(questions[0]!)
      expect(hidden).toHaveLength(2)
      expect(hidden).not.toContain('a')
    }
  })
})
