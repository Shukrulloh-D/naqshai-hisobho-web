'use client'

import Link from 'next/link'
import type { CSSProperties } from 'react'
import { accountHref, type Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Button } from '@/shared/ui'
import { countCorrect } from '../model/session'
import type { Question } from '../model/types'
import { useQuestionText } from './question-text'
import styles from './QuizResult.module.css'

interface QuizResultProps {
  catalog: Catalog
  questions: Question[]
  answers: string[]
  newBest: boolean
  onAgain: () => void
  onRetryMistakes: (mistakes: Question[]) => void
  onSetup: () => void
}

export function QuizResult({ catalog, questions, answers, newBest, onAgain, onRetryMistakes, onSetup }: QuizResultProps) {
  const { strings } = useStrings()
  const { prompt, label } = useQuestionText(catalog)
  // Если вышли раньше, считаем только отвеченные вопросы.
  const answered = questions.slice(0, answers.length)
  const correct = countCorrect(answered, answers)
  const percent = answered.length ? Math.round((correct / answered.length) * 100) : 0
  const praise = strings.quizPraise[percent >= 90 ? 0 : percent >= 70 ? 1 : percent >= 50 ? 2 : 3]
  const mistakes = answered.filter((q, i) => answers[i] !== q.key)

  return (
    <div className={styles.result}>
      <section className={styles.score}>
        <p className={styles.percent} style={{ '--percent': percent } as CSSProperties}>
          <span>{percent}%</span>
        </p>
        <p className={styles.count}>{strings.quizScore(correct, answered.length)}</p>
        <p className={styles.praise}>{praise}</p>
        {newBest && <p className={styles.newBest}>{strings.quizNewBest}</p>}
      </section>

      <div className={styles.actions}>
        {mistakes.length > 0 && (
          <Button variant="filled" onClick={() => onRetryMistakes(mistakes)}>
            {strings.quizRetryMistakes}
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
        <h2 className={styles.title}>{strings.quizMistakes}</h2>
        {mistakes.length === 0 ? (
          <p className={styles.none}>{strings.quizNoMistakes}</p>
        ) : (
          <ul className={styles.mistakes}>
            {mistakes.map((q) => {
              const { domain, number } = catalog.find(q.key)!.account
              return (
                <li key={q.key}>
                  <Link href={accountHref(domain, number)}>{prompt(q)}</Link>
                  <dl>
                    <dt>{strings.quizYourAnswer}</dt>
                    <dd className={styles.wrong}>{label(q.kind, answers[questions.indexOf(q)]!)}</dd>
                    <dt>{strings.quizRightAnswer}</dt>
                    <dd className={styles.right}>{label(q.kind, q.key)}</dd>
                  </dl>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
