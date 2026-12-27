'use client'

import { useState } from 'react'
import { useStrings } from '@/entities/preferences'
import type { LandingAccount } from '../model/types'
import styles from './SampleQuestion.module.css'

export interface Question {
  answer: LandingAccount
  options: string[]
}

// Один живой вопрос вместо рассказа о тесте.
export function SampleQuestion({ answer, options }: Question) {
  const { strings, language } = useStrings()
  const [chosen, setChosen] = useState<string | null>(null)
  const stateOf = (number: string) => {
    if (!chosen) return undefined
    if (number === answer.number) return 'correct'
    return number === chosen ? 'wrong' : 'dim'
  }

  return (
    <div className={styles.question}>
      <p className={styles.lead}>{strings.quizAskNumberLead}</p>
      <p className={styles.name}>{answer.name[language]}</p>
      <div className={styles.options}>
        {options.map((number) => (
          <button key={number} type="button" disabled={!!chosen} data-state={stateOf(number)} onClick={() => setChosen(number)}>
            {number}
          </button>
        ))}
      </div>
      <p className={styles.result} role="status">
        {chosen && (chosen === answer.number ? strings.quizCorrect : `${strings.quizWrong}: ${answer.number}`)}
      </p>
    </div>
  )
}
