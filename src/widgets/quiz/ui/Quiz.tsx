'use client'

import { useEffect, useReducer, useState, type ReactNode } from 'react'
import { loadCatalog, useCatalog, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import {
  countCorrect,
  dayNumber,
  ExamTimer,
  generateQuiz,
  inRange,
  matchesSource,
  optionsAt,
  pickHidden,
  QuizCard,
  QuizExam,
  quizReducer,
  quizRecords,
  QuizQuestion,
  QuizResult,
  QuizSetup,
  restoreSession,
  saveSession,
  type Question,
  type QuizConfig,
  useQuizRecords,
} from '@/features/quiz'
import { Button, CenteredMessage, Icon, IconLink, Spinner } from '@/shared/ui'
import styles from './Quiz.module.css'

export function Quiz() {
  const { status, catalog } = useCatalog()
  const { strings } = useStrings()

  useEffect(() => {
    loadCatalog()
  }, [])

  return (
    <div className={styles.page}>
      {catalog ? (
        <QuizFlow catalog={catalog} />
      ) : (
        <>
          <Toolbar title={strings.quiz} />
          <CenteredMessage>
            {status === 'error' ? (
              <>
                {strings.loadError}
                <Button onClick={loadCatalog}>{strings.retry}</Button>
              </>
            ) : (
              <Spinner label={strings.loading} />
            )}
          </CenteredMessage>
        </>
      )}
    </div>
  )
}

function QuizFlow({ catalog }: { catalog: Catalog }) {
  const { strings, language } = useStrings()
  const [state, dispatch] = useReducer(quizReducer, catalog, restoreSession)
  const { favorites } = usePreferences()
  const { memory } = useQuizRecords()
  const [cardsShown, setCardsShown] = useState(0)
  const [noteOpen, setNoteOpen] = useState(false)
  const isExam = state.step === 'play' && state.config.mode === 'exam'
  const options =
    state.step !== 'play'
      ? []
      : isExam
        ? // Подстраивать сложность нельзя: по ней было бы видно, верно ли отвечен прошлый вопрос.
          state.questions[state.index]!.options.normal
        : optionsAt(state.questions, state.answers, state.hidden, state.index)

  useEffect(() => saveSession(state), [state])

  function start(config: QuizConfig, only?: Question[]) {
    const today = dayNumber()
    const filter = (key: string) =>
      inRange(catalog.find(key)!.account.number, config.range) && matchesSource(config.source, key, memory, favorites, today)
    const questions = generateQuiz(catalog, config, language, { filter, only })
    // Все ошибки исправлены — повторять нечего, возвращаемся к настройкам.
    if (questions.length === 0) return dispatch({ type: 'setup' })
    const practice = !!only || config.source !== 'all' || config.mode === 'cards'
    if (!only && config.source === 'all') quizRecords.rememberConfig(config)
    dispatch({
      type: 'start',
      config,
      questions,
      practice,
      now: Date.now(),
    })
    window.scrollTo({ top: 0 })
  }

  function answer(key: string) {
    if (state.step !== 'play') return
    if (!isExam) {
      if (state.answers.length > state.index) return
      const right = state.questions[state.index]!.key
      quizRecords.recordAnswer(right, key === right, !!state.hidden[state.index])
    }
    dispatch({ type: 'answer', key })
  }

  function grade(known: boolean) {
    if (state.step !== 'cards') return
    const current = state.queue[0]!
    if (state.answers[current] === null) quizRecords.recordAnswer(state.questions[current]!.key, known, false)
    dispatch({ type: 'grade', known })
    setCardsShown((n) => n + 1)
    if (known && state.queue.length === 1) dispatch({ type: 'finish', newBest: false, now: Date.now() })
    window.scrollTo({ top: 0 })
  }

  function finish() {
    if (state.step !== 'play') return
    const { config, questions, answers, practice } = state
    if (isExam) {
      questions.forEach((q, i) => {
        if (answers[i]) quizRecords.recordAnswer(q.key, answers[i] === q.key, false)
      })
    }
    const complete = answers.length === questions.length
    // В рекорды идут только полные тесты, не повтор ошибок.
    const newBest =
      complete && !practice && quizRecords.submit(config, { correct: countCorrect(questions, answers), total: questions.length })
    dispatch({ type: 'finish', newBest, now: Date.now() })
    window.scrollTo({ top: 0 })
  }

  function next() {
    if (state.step !== 'play') return
    if (state.index === state.questions.length - 1) finish()
    else dispatch({ type: 'next' })
  }

  function quit() {
    const started = (state.step === 'play' || state.step === 'cards') && state.answers.some((a) => a !== null)
    if (started && state.step === 'cards') dispatch({ type: 'finish', newBest: false, now: Date.now() })
    else if (started) finish()
    else dispatch({ type: 'setup' })
  }

  return (
    <>
      <Toolbar
        title={strings.quiz}
        action={
          (state.step === 'play' || state.step === 'cards') && (
            <>
              {state.step === 'play' && state.deadline !== null && <ExamTimer deadline={state.deadline} onEnd={finish} />}
              {/* key: вопрос сменился — подтверждение начинается заново */}
              <QuitButton
                key={state.step === 'play' ? state.index : 'cards'}
                confirm={isExam && state.answers.some((a) => a !== null)}
                onQuit={quit}
              />
            </>
          )
        }
      />
      <main className={styles.content}>
        {state.step === 'setup' && <QuizSetup catalog={catalog} onStart={(config) => start(config)} />}
        {state.step === 'play' && isExam && (
          <QuizExam
            catalog={catalog}
            questions={state.questions}
            answers={state.answers}
            options={options}
            index={state.index}
            onAnswer={answer}
            onGoTo={(index) => dispatch({ type: 'goto', index })}
            onFinish={finish}
          />
        )}
        {state.step === 'cards' && state.queue.length > 0 && (
          <QuizCard
            // Одна и та же карточка может вернуться сразу — показываем ее снова закрытой.
            key={`${state.queue[0]}-${cardsShown}`}
            catalog={catalog}
            question={state.questions[state.queue[0]!]!}
            left={state.queue.length}
            total={state.questions.length}
            onGrade={grade}
          />
        )}
        {state.step === 'play' && !isExam && (
          <QuizQuestion
            key={state.index}
            catalog={catalog}
            questions={state.questions}
            answers={state.answers}
            options={options}
            index={state.index}
            hidden={state.hidden[state.index]}
            onHint={() => dispatch({ type: 'hint', hide: pickHidden(options, state.questions[state.index]!.key) })}
            noteOpen={noteOpen}
            onToggleNote={() => setNoteOpen((open) => !open)}
            onAnswer={answer}
            onNext={next}
          />
        )}
        {state.step === 'result' && (
          <QuizResult
            catalog={catalog}
            mode={state.config.mode}
            questions={state.questions}
            answers={state.answers}
            hidden={state.hidden}
            durationMs={state.finishedAt - state.startedAt}
            timeUp={state.deadline !== null && state.finishedAt >= state.deadline}
            newBest={state.newBest}
            onAgain={() => start(state.config)}
            // Ошибки экзамена разбираем в тренировке: там ответ виден сразу.
            onRetryMistakes={(mistakes) =>
              start({ ...state.config, mode: state.config.mode === 'exam' ? 'train' : state.config.mode }, mistakes)
            }
            onSetup={() => dispatch({ type: 'setup' })}
          />
        )}
      </main>
    </>
  )
}

// Экзамен легко прервать случайно, поэтому просим нажать еще раз.
function QuitButton({ confirm, onQuit }: { confirm: boolean; onQuit: () => void }) {
  const { strings } = useStrings()
  const [asked, setAsked] = useState(false)
  return (
    <Button variant={asked ? 'filled' : 'text'} onClick={() => (confirm && !asked ? setAsked(true) : onQuit())}>
      {asked ? strings.quizConfirmFinish : strings.quizQuit}
    </Button>
  )
}

function Toolbar({ title, action }: { title: string; action?: ReactNode }) {
  const { strings } = useStrings()
  return (
    <header className={styles.toolbar}>
      <div>
        <IconLink href="/accounts" icon="back" label={strings.back} />
        <h1>
          <Icon name="school" size={28} />
          {title}
        </h1>
        {action}
      </div>
    </header>
  )
}
