import type { Question, QuizConfig } from './types'

// practice — повтор ошибок: в рекорды не идет.
// answers[i] — ключ выбранного варианта; пока на текущий вопрос не ответили, answers.length === index.
export type QuizState =
  | { step: 'setup' }
  | { step: 'play'; config: QuizConfig; questions: Question[]; answers: string[]; index: number; practice: boolean }
  | { step: 'result'; config: QuizConfig; questions: Question[]; answers: string[]; practice: boolean; newBest: boolean }

export type QuizAction =
  | { type: 'start'; config: QuizConfig; questions: Question[]; practice?: boolean }
  | { type: 'answer'; key: string }
  | { type: 'next' }
  | { type: 'finish'; newBest: boolean }
  | { type: 'setup' }

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return {
        step: 'play',
        config: action.config,
        questions: action.questions,
        answers: [],
        index: 0,
        practice: action.practice ?? false,
      }
    case 'answer':
      if (state.step !== 'play' || state.answers.length > state.index) return state
      return { ...state, answers: [...state.answers, action.key] }
    case 'next':
      if (state.step !== 'play' || state.answers.length <= state.index) return state
      return { ...state, index: state.index + 1 }
    case 'finish':
      if (state.step !== 'play') return state
      return {
        step: 'result',
        config: state.config,
        questions: state.questions,
        answers: state.answers,
        practice: state.practice,
        newBest: action.newBest,
      }
    case 'setup':
      return { step: 'setup' }
  }
}

export function countCorrect(questions: Question[], answers: string[]) {
  return questions.filter((q, i) => answers[i] === q.key).length
}
