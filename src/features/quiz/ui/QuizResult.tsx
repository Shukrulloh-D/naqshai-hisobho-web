'use client'

import type { CSSProperties } from 'react'
import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Button, Icon } from '@/shared/ui'
import { gradeOf, scoredIndexes, UNKNOWN, type Answer } from '../model/session'
import type { Question, QuizMode } from '../model/types'
import { AccountNote } from './AccountNote'
import { useQuestionText } from './question-text'
import styles from './QuizResult.module.css'

interface QuizResultProps {
  catalog: Catalog
  mode: QuizMode
  questions: Question[]
  answers: Answer[]
  hidden: Record<number, string[]>
  durationMs: number
  timeUp: boolean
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
  const { catalog, mode, questions, answers, hidden, durationMs, timeUp, newBest, onAgain, onRetryMistakes, onSetup } = props
  const { strings, language } = useStrings()
  const { label } = useQuestionText(catalog)
  const isRight = (i: number) => answers[i] === questions[i]!.key
  const scored = scoredIndexes(mode, questions, answers)
  const correct = scored.filter(isRight).length
  const percent = scored.length ? Math.round((correct / scored.length) * 100) : 0
  const praise = strings.quizPraise[percent >= 90 ? 0 : percent >= 70 ? 1 : percent >= 50 ? 2 : 3]
  const mistakes = scored.filter((i) => !isRight(i)).map((i) => questions[i]!)
  const hints = Object.keys(hidden).length

  return (
    <div className={styles.result}>
      <section className={styles.score}>
        <p className={styles.ring} style={{ '--percent': percent } as CSSProperties}>
          <span>{percent}%</span>
        </p>
        <p className={styles.count}>{strings.quizScore(correct, scored.length)}</p>
        {mode === 'exam' && <p className={styles.grade}>{strings.quizGrade(gradeOf(percent))}</p>}
        <p className={styles.praise}>{timeUp ? strings.quizTimeUp : praise}</p>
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
          {scored
            .map((i) => ({ q: questions[i]!, i, right: isRight(i) }))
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
                    {!right && answers[i] !== UNKNOWN && (
                      <p className={styles.yours}>
                        {answers[i] ? (
                          <>
                            {strings.quizYourAnswer}: <s>{label(q.kind, answers[i])}</s>
                          </>
                        ) : (
                          strings.quizNoAnswer
                        )}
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
