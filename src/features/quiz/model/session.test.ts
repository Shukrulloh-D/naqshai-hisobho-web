import { describe, expect, it } from 'vitest'
import { countCorrect, quizReducer, type QuizState } from './session'
import type { Question } from './types'

const config = { domain: 'credit', section: null, mode: 'mixed', size: 10 } as const
const questions: Question[] = [
  { kind: 'name', key: 'a', options: ['a', 'b', 'c', 'd'] },
  { kind: 'number', key: 'b', options: ['a', 'b', 'c', 'd'] },
]

describe('quizReducer', () => {
  it('ответ можно дать один раз, дальше — только после ответа', () => {
    let s: QuizState = quizReducer({ step: 'setup' }, { type: 'start', config, questions })
    s = quizReducer(s, { type: 'next' })
    expect(s.step === 'play' && s.index).toBe(0)
    s = quizReducer(s, { type: 'answer', key: 'c' })
    s = quizReducer(s, { type: 'answer', key: 'a' })
    expect(s.step === 'play' && s.answers).toEqual(['c'])
    s = quizReducer(s, { type: 'next' })
    s = quizReducer(s, { type: 'answer', key: 'b' })
    s = quizReducer(s, { type: 'finish', newBest: true })
    expect(s.step).toBe('result')
    expect(s.step === 'result' && countCorrect(s.questions, s.answers)).toBe(1)
  })
})
