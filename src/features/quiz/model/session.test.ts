import { describe, expect, it } from 'vitest'
import { countCorrect, examMinutes, gradeOf, levelAfter, optionsAt, pickHidden, quizReducer, scoredIndexes, streakOf, UNKNOWN, type QuizState } from './session'
import type { Question } from './types'

const config = { domain: 'credit', mode: 'train', timed: false, section: null, range: null, source: 'all', size: 10 } as const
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

describe('экзамен', () => {
  const exam = { ...config, mode: 'exam', timed: true } as const
  const start = quizReducer({ step: 'setup' }, { type: 'start', config: exam, questions, now: 1000 })

  it('ответ можно поменять, к вопросу — вернуться, подсказки нет', () => {
    let s = quizReducer(start, { type: 'answer', key: 'c' })
    s = quizReducer(s, { type: 'goto', index: 1 })
    s = quizReducer(s, { type: 'goto', index: 0 })
    s = quizReducer(s, { type: 'answer', key: 'a' })
    s = quizReducer(s, { type: 'hint', hide: ['c', 'd'] })
    s = quizReducer(s, { type: 'goto', index: 9 })
    expect(s).toMatchObject({ step: 'play', index: 0, answers: ['a', null], hidden: {} })
  })

  it('время: полминуты на вопрос', () => {
    expect(start).toMatchObject({ deadline: 61_000 })
    expect([1, 10, 25, 50].map(examMinutes)).toEqual([1, 5, 13, 25])
    const free = quizReducer({ step: 'setup' }, { type: 'start', config: { ...exam, timed: false }, questions, now: 0 })
    expect(free).toMatchObject({ deadline: null })
  })

  it('неотвеченные вопросы идут в итог, в тренировке — нет', () => {
    expect(scoredIndexes('exam', questions, ['a', null])).toEqual([0, 1])
    expect(scoredIndexes('train', questions, ['a'])).toEqual([0])
  })

  it.each([[100, 5], [86, 5], [85, 4], [71, 4], [70, 3], [56, 3], [55, 2], [0, 2]])('%i%% → %i', (percent, grade) => {
    expect(gradeOf(percent)).toBe(grade)
  })
})

describe('карточки', () => {
  it('незнакомая возвращается в конец, в итог идет первая попытка', () => {
    let s = quizReducer({ step: 'setup' }, { type: 'start', config: { ...config, mode: 'cards' }, questions, now: 0 })
    s = quizReducer(s, { type: 'grade', known: false })
    expect(s).toMatchObject({ queue: [1, 0], answers: [UNKNOWN, null] })
    s = quizReducer(s, { type: 'grade', known: true })
    s = quizReducer(s, { type: 'grade', known: true })
    expect(s).toMatchObject({ queue: [], answers: [UNKNOWN, 'b'] })
    expect(quizReducer(s, { type: 'grade', known: true })).toBe(s)
  })
})
