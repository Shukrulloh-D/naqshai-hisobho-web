'use client'

import { useStrings } from '@/entities/preferences'
import { CenteredMessage, Logo } from '@/shared/ui'
import styles from './HomeView.module.css'

/** Правая панель, пока счет не выбран (видна только на широком экране). */
export function HomeView() {
  const { strings } = useStrings()
  return (
    <div className={styles.home}>
      <CenteredMessage>
        <Logo size={72} />
        {strings.chooseAccount}
      </CenteredMessage>
    </div>
  )
}
