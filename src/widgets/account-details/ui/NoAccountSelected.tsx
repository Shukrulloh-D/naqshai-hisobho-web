'use client'

import { useStrings } from '@/entities/preferences'
import { CenteredMessage, Logo } from '@/shared/ui'
import styles from './NoAccountSelected.module.css'

export function NoAccountSelected() {
  const { strings } = useStrings()
  return (
    <CenteredMessage fill>
      <Logo size={72} />
      <p className={styles.title}>{strings.chooseAccount}</p>
      <ul className={styles.tips}>
        {strings.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </CenteredMessage>
  )
}
