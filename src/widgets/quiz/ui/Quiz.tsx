'use client'

import { useEffect, useReducer, type ReactNode } from 'react'
import { loadCatalog, useCatalog, type Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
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
  const options = state.step === 'play' ? optionsAt(state.questions, state.answers, state.hidden, state.index) : []

  function start(config: QuizConfig, only?: Question[]) {
    if (!only) quizRecords.rememberConfig(config)
    dispatch({
      type: 'start',
      config,
      questions: generateQuiz(catalog, config, language, Math.random, only),
      practice: !!only,
      now: Date.now(),
    })
    window.scrollTo({ top: 0 })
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
            onAnswer={(key) => dispatch({ type: 'answer', key })}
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
      <IconLink href="/" icon="back" label={strings.back} />
      <h1>{title}</h1>
      {action}
    </header>
  )
}
