'use client'

import { useEffect } from 'react'
import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { cx } from '@/shared/lib'
import { Button, Icon } from '@/shared/ui'
import type { Question } from '../model/types'
import { useQuestionText } from './question-text'
import styles from './QuizQuestion.module.css'

interface QuizQuestionProps {
  catalog: Catalog
  question: Question
  index: number
  total: number
  answer: string | undefined
  onAnswer: (key: string) => void
  onNext: () => void
}

export function QuizQuestion({ catalog, question, index, total, answer, onAnswer, onNext }: QuizQuestionProps) {
  const { strings } = useStrings()
  const { prompt, label } = useQuestionText(catalog)
  const answered = answer !== undefined
  const isLast = index === total - 1

  // 1–4 — выбрать ответ, Enter или пробел — дальше.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const option = question.options[Number(event.key) - 1]
      if (!answered && option) onAnswer(option)
      else if (answered && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [question, answered, onAnswer, onNext])

  return (
    <div className={styles.question}>
      <div className={styles.progress}>
        <span>{strings.quizProgress(index + 1, total)}</span>
        <div className={styles.bar} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index + 1}>
          <div style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }} />
        </div>
      </div>

      <h2 className={styles.prompt}>{prompt(question)}</h2>

      <ol className={styles.options}>
        {question.options.map((key, i) => {
          const correct = key === question.key
          const state = !answered ? undefined : correct ? 'correct' : key === answer ? 'wrong' : 'dim'
          return (
            <li key={key}>
              <button
                type="button"
                className={cx(styles.option, question.kind === 'number' && styles.number)}
                data-state={state}
                disabled={answered}
                onClick={() => onAnswer(key)}
              >
                <span className={styles.key}>{i + 1}</span>
                <span className={styles.label}>{label(question.kind, key)}</span>
                {state === 'correct' && <Icon name="check" />}
                {state === 'wrong' && <Icon name="clear" />}
              </button>
            </li>
          )
        })}
      </ol>

      <div className={styles.footer} aria-live="polite">
        {answered && (
          <>
            <p className={answer === question.key ? styles.ok : styles.fail}>
              {answer === question.key ? strings.quizCorrect : strings.quizWrong}
            </p>
            <Button variant="filled" onClick={onNext} autoFocus>
              {isLast ? strings.quizShowResult : strings.quizNext}
            </Button>
          </>
        )}
      </div>
      <p className={styles.hint}>{strings.quizKeysHint}</p>
    </div>
  )
}
