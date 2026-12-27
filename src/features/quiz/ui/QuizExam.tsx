'use client'

import { useEffect } from 'react'
import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { cx } from '@/shared/lib'
import { Button, Icon } from '@/shared/ui'
import type { Answer } from '../model/session'
import type { Question } from '../model/types'
import { useQuestionText } from './question-text'
import { QuizPrompt } from './QuizPrompt'
import styles from './QuizQuestion.module.css'

interface QuizExamProps {
  catalog: Catalog
  questions: Question[]
  answers: Answer[]
  options: string[]
  index: number
  onAnswer: (key: string) => void
  onGoTo: (index: number) => void
  onFinish: () => void
}

// Вопрос экзамена: верно или нет, видно только в конце, а до того ответ можно поменять.
export function QuizExam({ catalog, questions, answers, options, index, onAnswer, onGoTo, onFinish }: QuizExamProps) {
  const { strings } = useStrings()
  const { label } = useQuestionText(catalog)
  const question = questions[index]!
  const isLast = index === questions.length - 1
  const unanswered = answers.filter((a) => a === null).length

  // 1–4 — выбрать, стрелки — ходить по вопросам, Enter — дальше.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const option = options[Number(event.key) - 1]
      const onButton = (event.target as Element).closest('button, a')
      if (option) onAnswer(option)
      else if (event.key === 'ArrowLeft' && index > 0) onGoTo(index - 1)
      else if (!isLast && (event.key === 'ArrowRight' || (event.key === 'Enter' && !onButton))) onGoTo(index + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [options, index, isLast, onAnswer, onGoTo])

  return (
    <div className={styles.question}>
      <div className={styles.status}>
        <span>{strings.quizProgress(index + 1, questions.length)}</span>
      </div>
      <ol className={styles.track} data-long={questions.length > 30 || undefined} aria-hidden="true">
        {questions.map((q, i) => (
          <li key={q.key} data-state={i === index ? 'current' : answers[i] !== null ? 'done' : undefined} />
        ))}
      </ol>

      <QuizPrompt kind={question.kind} account={catalog.find(question.key)!.account} />

      <ol className={styles.options}>
        {options.map((key, i) => (
          <li key={key}>
            <button
              type="button"
              className={cx(styles.option, question.kind === 'number' && styles.number)}
              data-state={answers[index] === key ? 'selected' : undefined}
              aria-pressed={answers[index] === key}
              // Клик мышью не забирает фокус: Enter ведет дальше, а не нажимает вариант еще раз.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onAnswer(key)}
            >
              <span className={styles.key}>{i + 1}</span>
              <span className={styles.label}>{label(question.kind, key)}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.feedbackActions}>
        <Button variant="text" className={styles.open} disabled={index === 0} onClick={() => onGoTo(index - 1)}>
          {strings.back}
        </Button>
        {isLast ? (
          <>
            {unanswered > 0 && (
              <Button variant="text" className={styles.unanswered} onClick={() => onGoTo(answers.indexOf(null))}>
                {strings.quizUnanswered(unanswered)}
              </Button>
            )}
            <Button variant="filled" className={styles.next} onClick={onFinish}>
              {strings.quizFinish}
            </Button>
          </>
        ) : (
          <Button variant="filled" className={styles.next} onClick={() => onGoTo(index + 1)}>
            {strings.quizNext}
            <Icon name="chevronRight" size={20} />
          </Button>
        )}
      </div>
    </div>
  )
}
