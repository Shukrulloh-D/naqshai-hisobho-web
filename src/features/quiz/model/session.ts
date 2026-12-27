import { QUIZ_LEVELS, type Question, type QuizConfig, type QuizLevel, type QuizMode } from './types'

export type Answer = string | null

interface Progress {
  config: QuizConfig
  questions: Question[]
  // answers[i] — ключ выбранного варианта. В тренировке список растет по ходу,
  // в экзамене и карточках место есть для каждого вопроса, null — еще не отвечен.
  answers: Answer[]
  // Варианты, убранные подсказкой 50/50, по номеру вопроса.
  hidden: Record<number, string[]>
  // Повтор ошибок: в рекорды не идет.
  practice: boolean
  startedAt: number
  // Когда закончится время экзамена.
  deadline: number | null
}

export type QuizState =
  | { step: 'setup' }
  | ({ step: 'play'; index: number } & Progress)
  // queue — номера карточек, которые осталось показать; первая — текущая.
  | ({ step: 'cards'; queue: number[] } & Progress)
  | ({ step: 'result'; finishedAt: number; newBest: boolean } & Progress)

export type QuizAction =
  | { type: 'start'; config: QuizConfig; questions: Question[]; practice?: boolean; now: number }
  | { type: 'hint'; hide: string[] }
  | { type: 'answer'; key: string }
  | { type: 'next' }
  | { type: 'goto'; index: number }
  | { type: 'grade'; known: boolean }
  | { type: 'finish'; newBest: boolean; now: number }
  | { type: 'setup' }

// Ответ «не знаю» в карточках.
export const UNKNOWN = ''

// Полминуты на вопрос.
export const examMinutes = (questions: number) => Math.max(1, Math.ceil(questions / 2))

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start': {
      const { config, questions, now } = action
      const progress: Progress = {
        config,
        questions,
        answers: config.mode === 'train' ? [] : questions.map(() => null),
        hidden: {},
        practice: action.practice ?? false,
        startedAt: now,
        deadline: config.mode === 'exam' && config.timed ? now + examMinutes(questions.length) * 60_000 : null,
      }
      return config.mode === 'cards'
        ? { step: 'cards', queue: questions.map((_, i) => i), ...progress }
        : { step: 'play', index: 0, ...progress }
    }
    case 'hint':
      if (state.step !== 'play' || state.config.mode !== 'train') return state
      if (state.answers.length > state.index || state.hidden[state.index]) return state
      return { ...state, hidden: { ...state.hidden, [state.index]: action.hide } }
    case 'answer':
      if (state.step !== 'play') return state
      // До конца экзамена ответ можно поменять.
      if (state.config.mode === 'exam') return { ...state, answers: state.answers.with(state.index, action.key) }
      if (state.answers.length > state.index) return state
      return { ...state, answers: [...state.answers, action.key] }
    case 'next':
      if (state.step !== 'play' || state.answers.length <= state.index) return state
      return { ...state, index: Math.min(state.index + 1, state.questions.length - 1) }
    case 'goto':
      if (state.step !== 'play' || state.config.mode !== 'exam' || !state.questions[action.index]) return state
      return { ...state, index: action.index }
    case 'grade': {
      if (state.step !== 'cards' || state.queue.length === 0) return state
      const [current, ...rest] = state.queue as [number, ...number[]]
      const answers =
        state.answers[current] === null
          ? // В итог идет первая попытка: пустая строка — «не знаю».
            state.answers.with(current, action.known ? state.questions[current]!.key : UNKNOWN)
          : state.answers
      // Незнакомая карточка возвращается в конец, пока ее не узнают.
      return { ...state, answers, queue: action.known ? rest : [...rest, current] }
    }
    case 'finish': {
      if (state.step !== 'play' && state.step !== 'cards') return state
      const { config, questions, answers, hidden, practice, startedAt, deadline } = state
      return { step: 'result', config, questions, answers, hidden, practice, startedAt, deadline, finishedAt: action.now, newBest: action.newBest }
    }
    case 'setup':
      return { step: 'setup' }
  }
}

// Вопросы, которые идут в итог: в экзамене все, иначе только отвеченные (если вышли раньше).
export function scoredIndexes(mode: QuizMode, questions: Question[], answers: Answer[]) {
  return questions.flatMap((_, i) => (mode === 'exam' || typeof answers[i] === 'string' ? [i] : []))
}

// Пятибалльная оценка по проценту верных ответов.
export function gradeOf(percent: number) {
  return percent >= 86 ? 5 : percent >= 71 ? 4 : percent >= 56 ? 3 : 2
}

export function countCorrect(questions: Question[], answers: Answer[]) {
  return questions.filter((q, i) => answers[i] === q.key).length
}

// Сколько последних ответов подряд верные.
export function streakOf(questions: Question[], answers: Answer[]) {
  const lastMistake = answers.findLastIndex((answer, i) => answer !== questions[i]!.key)
  return answers.length - 1 - lastMistake
}

// Верных ответов подряд, после которых вопросы становятся сложнее.
const STREAK_TO_LEVEL_UP = 3

// Сложность следующего вопроса: начинаем с легкой, серия верных ответов ее повышает, ошибка понижает.
// Ответ с подсказкой 50/50 в серию не идет.
export function levelAfter(questions: Question[], answers: Answer[], hidden: Record<number, string[]>): QuizLevel {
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
export function optionsAt(questions: Question[], answers: Answer[], hidden: Record<number, string[]>, index: number) {
  return questions[index]!.options[levelAfter(questions, answers.slice(0, index), hidden)]
}

// Два неверных варианта, которые убирает подсказка.
export function pickHidden(options: string[], right: string, random: () => number = Math.random): string[] {
  const wrong = options.filter((key) => key !== right)
  wrong.splice(Math.floor(random() * wrong.length), 1)
  return wrong
}
