import type { Question, QuizConfig } from './types'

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

// Два неверных варианта, которые убирает подсказка.
export function pickHidden(question: Question, random: () => number = Math.random): string[] {
  const wrong = question.options.filter((key) => key !== question.key)
  wrong.splice(Math.floor(random() * wrong.length), 1)
  return wrong
}
