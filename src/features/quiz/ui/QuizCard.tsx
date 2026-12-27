'use client'

import { useEffect, useState } from 'react'
import type { Catalog } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { Button, Icon } from '@/shared/ui'
import type { Question } from '../model/types'
import { AccountNote } from './AccountNote'
import { useQuestionText } from './question-text'
import styles from './QuizCard.module.css'

interface QuizCardProps {
  catalog: Catalog
  question: Question
  left: number
  total: number
  onGrade: (known: boolean) => void
}

// Карточка без вариантов ответа: вспомнить самому труднее, чем узнать, зато запоминается лучше.
export function QuizCard({ catalog, question, left, total, onGrade }: QuizCardProps) {
  const { strings } = useStrings()
  const { label } = useQuestionText(catalog)
  const [flipped, setFlipped] = useState(false)
  const entry = catalog.find(question.key)!
  const answerKind = question.kind
  const askKind = answerKind === 'name' ? 'number' : 'name'

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
      const onButton = (event.target as Element).closest('button, a')
      if (!flipped && (event.key === ' ' || event.key === 'Enter') && !onButton) {
        event.preventDefault()
        setFlipped(true)
      } else if (flipped && event.key === '1') onGrade(false)
      else if (flipped && event.key === '2') onGrade(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flipped, onGrade])

  return (
    <div className={styles.wrap}>
      <div className={styles.status}>
        <span>{strings.quizCardsLeft(left)}</span>
        <progress value={total - left} max={total} aria-hidden="true" />
      </div>

      <div className={styles.card} data-flipped={flipped || undefined}>
        <p className={styles.lead}>{answerKind === 'name' ? strings.quizAskNameLead : strings.quizAskNumberLead}</p>
        <p className={styles[askKind]}>{label(askKind, question.key)}</p>
        {flipped && (
          <div className={styles.back} aria-live="polite">
            <p className={styles[answerKind]}>{label(answerKind, question.key)}</p>
            <AccountNote entry={entry} />
          </div>
        )}
      </div>

      <div className={styles.actions}>
        {flipped ? (
          <>
            <Button className={styles.unknown} onClick={() => onGrade(false)}>
              <Icon name="clear" size={20} /> {strings.quizDontKnow}
            </Button>
            <Button className={styles.known} onClick={() => onGrade(true)}>
              <Icon name="check" size={20} /> {strings.quizKnow}
            </Button>
          </>
        ) : (
          <Button variant="filled" autoFocus onClick={() => setFlipped(true)}>
            {strings.quizShowAnswer}
          </Button>
        )}
      </div>
    </div>
  )
}
