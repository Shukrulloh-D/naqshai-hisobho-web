'use client'

import { useState } from 'react'
import { accountHref, shareText, shortAccountHref, type AccountDetails } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { IconButton } from '@/shared/ui'
import styles from './ShareButtons.module.css'

export function ShareButtons({ account }: { account: AccountDetails }) {
  const { strings, language } = useStrings()
  const [toast, setToast] = useState<string | null>(null)
  const text = shareText(account, language, strings)

  // Номер есть только в одном плане — даем короткую ссылку /account/10100/.
  const url = () =>
    `${location.origin}${account.numberIsUnique ? shortAccountHref(account.number) : accountHref(account.domain, account.number)}/`

  async function copy(value: string, message: string) {
    await navigator.clipboard.writeText(value)
    setToast(message)
    setTimeout(() => setToast(null), 2000)
  }

  async function share() {
    if (!navigator.share) return copy(`${text}\n${url()}`, strings.copied)
    try {
      await navigator.share({ title: `${strings.account} ${account.number}`, text, url: url() })
    } catch {
      // пользователь закрыл окно
    }
  }

  return (
    <>
      <IconButton icon="link" label={strings.copyLink} onClick={() => copy(url(), strings.linkCopied)} />
      <IconButton icon="copy" label={strings.copy} onClick={() => copy(text, strings.copied)} />
      <IconButton icon="share" label={strings.share} onClick={share} />
      <div className={styles.toast} role="status" data-visible={toast ? true : undefined}>
        {toast}
      </div>
    </>
  )
}
