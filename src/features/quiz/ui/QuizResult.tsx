'use client'

import type { CSSProperties } from 'react'
import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Button, Icon } from '@/shared/ui'
import { countCorrect } from '../model/session'
import type { Question } from '../model/types'
import { AccountNote } from './AccountNote'
import { useQuestionText } from './question-text'
import styles from './QuizResult.module.css'

interface QuizResultProps {
  catalog: Catalog
  questions: Question[]
  answers: string[]
  hidden: Record<number, string[]>
  durationMs: number
  newBest: boolean
  onAgain: () => void
  onRetryMistakes: (mistakes: Question[]) => void
  onSetup: () => void
}

const formatDuration = (ms: number) => {
  const seconds = Math.round(ms / 1000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function QuizResult(props: QuizResultProps) {
  const { catalog, questions, answers, hidden, durationMs, newBest, onAgain, onRetryMistakes, onSetup } = props
  const { strings, language } = useStrings()
  const { label } = useQuestionText(catalog)
  // Если вышли раньше, считаем только отвеченные вопросы.
  const answered = questions.slice(0, answers.length)
  const correct = countCorrect(answered, answers)
  const percent = answered.length ? Math.round((correct / answered.length) * 100) : 0
  const praise = strings.quizPraise[percent >= 90 ? 0 : percent >= 70 ? 1 : percent >= 50 ? 2 : 3]
  const mistakes = answered.filter((q, i) => answers[i] !== q.key)
  const hints = Object.keys(hidden).length

  return (
    <div className={styles.result}>
      <section className={styles.score}>
        <p className={styles.ring} style={{ '--percent': percent } as CSSProperties}>
          <span>{percent}%</span>
        </p>
        <p className={styles.count}>{strings.quizScore(correct, answered.length)}</p>
        <p className={styles.praise}>{praise}</p>
        <p className={styles.meta}>
          {strings.quizTime} {formatDuration(durationMs)}
          {hints > 0 && ` · ${strings.quizHintsUsed(hints)}`}
        </p>
        {newBest && <p className={styles.newBest}>{strings.quizNewBest}</p>}
      </section>

      <div className={styles.actions}>
        {mistakes.length > 0 && (
          <Button variant="filled" onClick={() => onRetryMistakes(mistakes)}>
            {strings.quizRetryMistakes} · {mistakes.length}
          </Button>
        )}
        <Button variant={mistakes.length ? 'tonal' : 'filled'} onClick={onAgain}>
          {strings.quizAgain}
        </Button>
        <Button variant="text" onClick={onSetup}>
          {strings.quizSettings}
        </Button>
      </div>

      <section>
        <h2 className={styles.title}>{strings.quizReview}</h2>
        {mistakes.length === 0 && <p className={styles.none}>{strings.quizNoMistakes}</p>}
        {/* Сначала ошибки, потом верные ответы */}
        <ol className={styles.review}>
          {answered
            .map((q, i) => ({ q, i, right: answers[i] === q.key }))
            .sort((a, b) => Number(a.right) - Number(b.right))
            .map(({ q, i, right }) => {
              const entry = catalog.find(q.key)!
              const { number, name } = entry.account
              return (
                <li key={q.key} data-right={right || undefined}>
                  <Icon name={right ? 'check' : 'clear'} className={styles.mark} />
                  <div>
                    <details className={styles.account}>
                      <summary>
                        <span>
                          <b>{number}</b> — {name[language]}
                        </span>
                        <Icon name="chevronRight" size={20} />
                      </summary>
                      <AccountNote entry={entry} />
                    </details>
                    {!right && (
                      <p className={styles.yours}>
                        {strings.quizYourAnswer}: <s>{label(q.kind, answers[i]!)}</s>
                      </p>
                    )}
                    {hidden[i] && <p className={styles.withHint}>{strings.quizWithHint}</p>}
                  </div>
                </li>
              )
            })}
        </ol>
      </section>
    </div>
  )
}
