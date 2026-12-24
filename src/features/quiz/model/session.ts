import { QUIZ_LEVELS, type Question, type QuizConfig, type QuizLevel } from './types'

interface Progress {
  config: QuizConfig
  questions: Question[]
  // answers[i] — ключ выбранного варианта.
  answers: string[]
  // Варианты, убранные подсказкой 50/50, по номеру вопроса.
  hidden: Record<number, string[]>
  // Повтор ошибок: в рекорды не идет.
  practice: boolean
  startedAt: number
}

export type QuizState =
  | { step: 'setup' }
  | ({ step: 'play'; index: number } & Progress)
  | ({ step: 'result'; finishedAt: number; newBest: boolean } & Progress)

export type QuizAction =
  | { type: 'start'; config: QuizConfig; questions: Question[]; practice?: boolean; now: number }
  | { type: 'hint'; hide: string[] }
  | { type: 'answer'; key: string }
  | { type: 'next' }
  | { type: 'finish'; newBest: boolean; now: number }
  | { type: 'setup' }

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return {
        step: 'play',
        config: action.config,
        questions: action.questions,
        answers: [],
        hidden: {},
        practice: action.practice ?? false,
        startedAt: action.now,
        index: 0,
      }
    case 'hint':
      if (state.step !== 'play' || state.answers.length > state.index || state.hidden[state.index]) return state
      return { ...state, hidden: { ...state.hidden, [state.index]: action.hide } }
    case 'answer':
      if (state.step !== 'play' || state.answers.length > state.index) return state
      return { ...state, answers: [...state.answers, action.key] }
    case 'next':
      if (state.step !== 'play' || state.answers.length <= state.index) return state
      return { ...state, index: state.index + 1 }
    case 'finish': {
      if (state.step !== 'play') return state
      const { config, questions, answers, hidden, practice, startedAt } = state
      return { step: 'result', config, questions, answers, hidden, practice, startedAt, finishedAt: action.now, newBest: action.newBest }
    }
    case 'setup':
      return { step: 'setup' }
  }
}

export function countCorrect(questions: Question[], answers: string[]) {
  return questions.filter((q, i) => answers[i] === q.key).length
}

// Сколько последних ответов подряд верные.
export function streakOf(questions: Question[], answers: string[]) {
  const lastMistake = answers.findLastIndex((answer, i) => answer !== questions[i]!.key)
  return answers.length - 1 - lastMistake
}

// Верных ответов подряд, после которых вопросы становятся сложнее.
const STREAK_TO_LEVEL_UP = 3

// Сложность следующего вопроса: начинаем с легкой, серия верных ответов ее повышает, ошибка понижает.
// Ответ с подсказкой 50/50 в серию не идет.
export function levelAfter(questions: Question[], answers: string[], hidden: Record<number, string[]>): QuizLevel {
  let level = 0
  let streak = 0
  answers.forEach((answer, i) => {
    if (answer !== questions[i]!.key) {
      level = Math.max(level - 1, 0)
      streak = 0
    } else if (!hidden[i] && ++streak === STREAK_TO_LEVEL_UP) {
      level = Math.min(level + 1, QUIZ_LEVELS.length - 1)
      streak = 0
    }
  })
  return QUIZ_LEVELS[level]!
}

// Варианты вопроса index на том уровне, до которого человек к нему дошел.
export function optionsAt(questions: Question[], answers: string[], hidden: Record<number, string[]>, index: number) {
  return questions[index]!.options[levelAfter(questions, answers.slice(0, index), hidden)]
}

// Два неверных варианта, которые убирает подсказка.
export function pickHidden(options: string[], right: string, random: () => number = Math.random): string[] {
  const wrong = options.filter((key) => key !== right)
  wrong.splice(Math.floor(random() * wrong.length), 1)
  return wrong
}
