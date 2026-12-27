import type { Account } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import type { Question } from '../model/types'
import styles from './QuizQuestion.module.css'

// Вопрос: дан номер или название счета.
export function QuizPrompt({ kind, account }: { kind: Question['kind']; account: Account }) {
  const { strings, language } = useStrings()
  return (
    <div className={styles.prompt}>
      <p>{kind === 'name' ? strings.quizAskNameLead : strings.quizAskNumberLead}</p>
      {kind === 'name' ? (
        <span className={styles.askNumber}>{account.number}</span>
      ) : (
        <span className={styles.askName}>{account.name[language]}</span>
      )}
    </div>
  )
}
