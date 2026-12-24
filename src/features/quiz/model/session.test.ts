import { describe, expect, it } from 'vitest'
import { countCorrect, levelAfter, optionsAt, pickHidden, quizReducer, streakOf, type QuizState } from './session'
import type { Question } from './types'

const config = { domain: 'credit', section: null, source: 'all', size: 10 } as const
const abcd = ['a', 'b', 'c', 'd']
const options = { easy: abcd, normal: abcd, hard: abcd }
const questions: Question[] = [
  { kind: 'name', key: 'a', options },
  { kind: 'number', key: 'b', options },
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
      const hidden = pickHidden(abcd, 'a')
      expect(hidden).toHaveLength(2)
      expect(hidden).not.toContain('a')
    }
  })
})

describe('levelAfter', () => {
  const many: Question[] = Array.from({ length: 12 }, () => ({
    kind: 'name',
    key: 'a',
    options: { easy: ['easy'], normal: ['normal'], hard: ['hard'] },
  }))
  // + верно, - неверно, h верно с подсказкой
  const parse = (log: string) => ({
    answers: [...log].map((c) => (c === '-' ? 'x' : 'a')),
    hidden: Object.fromEntries([...log].flatMap((c, i) => (c === 'h' ? [[i, ['b', 'c']]] : []))),
  })

  it.each([
    ['', 'easy'],
    ['++', 'easy'],
    ['+++', 'normal'],
    ['+++++', 'normal'],
    ['++++++', 'hard'],
    ['+++++++++', 'hard'],
    ['++++++-', 'normal'],
    ['++-+', 'easy'],
    ['---', 'easy'],
    ['++h', 'easy'],
    ['++h+', 'normal'],
  ])('%s → %s', (log, level) => {
    const { answers, hidden } = parse(log)
    expect(levelAfter(many, answers, hidden)).toBe(level)
  })

  it('ответ на текущий вопрос не меняет его варианты', () => {
    const { answers, hidden } = parse('+++')
    expect(optionsAt(many, answers, hidden, 2)).toEqual(['easy'])
    expect(optionsAt(many, answers, hidden, 3)).toEqual(['normal'])
  })
})

describe('streakOf', () => {
  const five: Question[] = Array.from({ length: 5 }, () => ({ kind: 'name', key: 'a', options }))
  it.each([
    ['', 0],
    ['a', 1],
    ['aaa', 3],
    ['aab', 0],
    ['abaa', 2],
  ])('ответы «%s» → %i', (answers, streak) => {
    expect(streakOf(five, [...answers])).toBe(streak)
  })
})
