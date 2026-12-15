'use client'

import { useState } from 'react'
import { shareText, type Describable } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { IconButton } from '@/shared/ui'
import styles from './ShareActions.module.css'

/** «Копировать» и «Поделиться» (Web Share API, если браузер его поддерживает). */
export function ShareActions({ account }: { account: Describable }) {
  const { strings, language } = useStrings()
  const [toast, setToast] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(shareText(account, language, strings))
    setToast(true)
    setTimeout(() => setToast(false), 2000)
  }

  const share = async () => {
    const text = shareText(account, language, strings)
    if (navigator.share) {
      try {
        await navigator.share({ title: `${strings.account} ${account.number}`, text, url: location.href })
      } catch {
        // Пользователь закрыл окно «Поделиться» — это не ошибка.
      }
    } else {
      await copy()
    }
  }

  return (
    <>
      <IconButton icon="copy" label={strings.copy} onClick={copy} />
      <IconButton icon="share" label={strings.share} onClick={share} />
      <div className={styles.toast} role="status" data-visible={toast || undefined}>
        {toast ? strings.copied : ''}
      </div>
    </>
  )
}
