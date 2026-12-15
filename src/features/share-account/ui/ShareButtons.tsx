'use client'

import { useState } from 'react'
import { shareText, type AccountDetails } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { IconButton } from '@/shared/ui'
import styles from './ShareButtons.module.css'

export function ShareButtons({ account }: { account: AccountDetails }) {
  const { strings, language } = useStrings()
  const [copied, setCopied] = useState(false)
  const text = shareText(account, language, strings)

  async function copy() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function share() {
    if (!navigator.share) return copy()
    try {
      await navigator.share({ title: `${strings.account} ${account.number}`, text, url: location.href })
    } catch {
      // пользователь закрыл окно
    }
  }

  return (
    <>
      <IconButton icon="copy" label={strings.copy} onClick={copy} />
      <IconButton icon="share" label={strings.share} onClick={share} />
      <div className={styles.toast} role="status" data-visible={copied || undefined}>
        {copied && strings.copied}
      </div>
    </>
  )
}
