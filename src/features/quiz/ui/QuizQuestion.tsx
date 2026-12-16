'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { accountHref, type Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { cx } from '@/shared/lib'
import { Button, Icon } from '@/shared/ui'
import type { Question } from '../model/types'
import { useQuestionText } from './question-text'
import styles from './QuizQuestion.module.css'

interface QuizQuestionProps {
  catalog: Catalog
  questions: Question[]
  answers: string[]
  index: number
  hidden: string[] | undefined
  onHint: () => void
  onAnswer: (key: string) => void
  onNext: () => void
}

export function QuizQuestion({ catalog, questions, answers, index, hidden, onHint, onAnswer, onNext }: QuizQuestionProps) {
  const { strings, language } = useStrings()
  const { label } = useQuestionText(catalog)
  const question = questions[index]!
  const answer = answers[index]
  const answered = answer !== undefined
  const isRight = answer === question.key
  const isLast = index === questions.length - 1
  const correct = answers.filter((a, i) => a === questions[i]!.key).length
  const options = question.options.filter((key) => !hidden?.includes(key))
  const { account, parent } = catalog.find(question.key)!
  const feedbackRef = useRef<HTMLDivElement>(null)

  // На маленьком экране объяснение может оказаться ниже края — прокручиваем к нему.
  useEffect(() => {
    if (answered) feedbackRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [answered])

  // 1–4 — выбрать ответ, Enter или пробел — дальше.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const option = question.options[Number(event.key) - 1]
      if (!answered && option && !hidden?.includes(option)) onAnswer(option)
      else if (answered && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [question, answered, hidden, onAnswer, onNext])

  return (
    <div className={styles.question}>
      <div className={styles.status}>
        <span>{strings.quizProgress(index + 1, questions.length)}</span>
        <span className={styles.score}>
          <span className={styles.ok}>
            <Icon name="check" size={18} /> {correct}
          </span>
          <span className={styles.fail}>
            <Icon name="clear" size={18} /> {answers.length - correct}
          </span>
        </span>
      </div>

      {/* Полоска из отрезков: каждый вопрос — свой цвет */}
      <ol className={styles.track} aria-hidden="true">
        {questions.map((q, i) => (
          <li
            key={q.key}
            data-state={i < answers.length ? (answers[i] === q.key ? 'ok' : 'fail') : i === index ? 'current' : undefined}
          />
        ))}
      </ol>

      <div className={styles.prompt}>
        <p>{question.kind === 'name' ? strings.quizAskNameLead : strings.quizAskNumberLead}</p>
        {question.kind === 'name' ? (
          <span className={styles.askNumber}>{account.number}</span>
        ) : (
          <span className={styles.askName}>{account.name[language]}</span>
        )}
      </div>

      <ol className={styles.options}>
        {question.options.map((key, i) => {
          const removed = hidden?.includes(key)
          const state = !answered ? undefined : key === question.key ? 'correct' : key === answer ? 'wrong' : 'dim'
          return (
            <li key={key} hidden={removed}>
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

      {!answered && (
        <Button variant="text" className={styles.hint} disabled={options.length < 4} onClick={onHint}>
          50/50 · {strings.quizHintLabel}
        </Button>
      )}

      {answered && (
        <div ref={feedbackRef} className={styles.feedback} data-right={isRight || undefined} role="status">
          <p className={styles.verdict}>
            <Icon name={isRight ? 'check' : 'clear'} />
            {isRight ? strings.quizCorrect : strings.quizWrong}
          </p>
          {/* Сразу объясняем ответ: так тест учит, а не только проверяет. */}
          <p className={styles.explain}>
            {!isRight && <span className={styles.explainLabel}>{strings.quizRightAnswer}: </span>}
            <b>{account.number}</b> — {account.name[language]}
          </p>
          {parent && (
            <p className={styles.group}>
              {strings.quizGroup}: {parent.account.number} · {parent.account.name[language]}
            </p>
          )}
          <div className={styles.feedbackActions}>
            <Link href={accountHref(account.domain, account.number)} target="_blank" className={styles.open}>
              {strings.quizOpenAccount} ↗
            </Link>
            <Button variant="filled" onClick={onNext} autoFocus className={styles.next}>
              {isLast ? strings.quizShowResult : strings.quizNext}
              <Icon name="chevronRight" size={20} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
