'use client'

import { useEffect, useReducer, useState, type ReactNode } from 'react'
import { loadCatalog, useCatalog, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import {
  countCorrect,
  generateQuiz,
  optionsAt,
  pickHidden,
  quizReducer,
  quizRecords,
  QuizQuestion,
  QuizResult,
  QuizSetup,
  type Question,
  type QuizConfig,
  useQuizRecords,
} from '@/features/quiz'
import { Button, CenteredMessage, IconLink, Spinner } from '@/shared/ui'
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
  const [state, dispatch] = useReducer(quizReducer, { step: 'setup' })
  const { favorites } = usePreferences()
  const { mistakes } = useQuizRecords()
  const [noteOpen, setNoteOpen] = useState(false)
  const options = state.step === 'play' ? optionsAt(state.questions, state.answers, state.hidden, state.index) : []

  function start(config: QuizConfig, only?: Question[]) {
    const keys = { all: undefined, mistakes, favorites }[config.source]
    const questions = generateQuiz(catalog, config, language, { keys, only })
    // Все ошибки исправлены — повторять нечего, возвращаемся к настройкам.
    if (questions.length === 0) return dispatch({ type: 'setup' })
    const practice = !!only || config.source !== 'all'
    if (!practice) quizRecords.rememberConfig(config)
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
    if (state.step !== 'play' || state.answers.length > state.index) return
    const right = state.questions[state.index]!.key
    quizRecords.recordAnswer(right, key === right, !!state.hidden[state.index])
    dispatch({ type: 'answer', key })
  }

  function finish() {
    if (state.step !== 'play') return
    const { config, questions, answers, practice } = state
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
    if (state.step === 'play' && state.answers.length > 0) finish()
    else dispatch({ type: 'setup' })
  }

  return (
    <>
      <Toolbar
        title={strings.quiz}
        action={
          state.step === 'play' && (
            <Button variant="text" onClick={quit}>
              {strings.quizQuit}
            </Button>
          )
        }
      />
      <main className={styles.content}>
        {state.step === 'setup' && <QuizSetup catalog={catalog} onStart={(config) => start(config)} />}
        {state.step === 'play' && (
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
            questions={state.questions}
            answers={state.answers}
            hidden={state.hidden}
            durationMs={state.finishedAt - state.startedAt}
            newBest={state.newBest}
            onAgain={() => start(state.config)}
            onRetryMistakes={(mistakes) => start(state.config, mistakes)}
            onSetup={() => dispatch({ type: 'setup' })}
          />
        )}
      </main>
    </>
  )
}

function Toolbar({ title, action }: { title: string; action?: ReactNode }) {
  const { strings } = useStrings()
  return (
    <header className={styles.toolbar}>
      <IconLink href="/accounts" icon="back" label={strings.back} />
      <h1>{title}</h1>
      {action}
    </header>
  )
}
