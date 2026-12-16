'use client'

import { useEffect, useRef, useState } from 'react'
import { accountHref, shareText, shortAccountHref, type AccountDetails } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { IconButton } from '@/shared/ui'
import styles from './ShareButtons.module.css'

export function ShareButtons({ account }: { account: AccountDetails }) {
  const { strings, language } = useStrings()
  const [toast, setToast] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const text = shareText(account, language, strings)
  const title = `${strings.account} ${account.number}`

  // Номер есть только в одном плане — даем короткую ссылку /account/10100/.
  const url = () =>
    `${location.origin}${account.numberIsUnique ? shortAccountHref(account.number) : accountHref(account.domain, account.number)}/`

  // Меню закрывается кликом мимо него и клавишей Esc.
  useEffect(() => {
    if (!menuOpen) return
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [menuOpen])

  async function copy(value: string, message: string) {
    await navigator.clipboard.writeText(value)
    setMenuOpen(false)
    setToast(message)
    setTimeout(() => setToast(null), 2000)
  }

  // На телефоне — системное окно «Поделиться», на компьютере без него — свое меню.
  async function share() {
    if (!navigator.share) return setMenuOpen((open) => !open)
    try {
      await navigator.share({ title, text, url: url() })
    } catch {
      // пользователь закрыл окно
    }
  }

  const targets = () => {
    const link = url()
    const message = `${text}\n${link}`
    return [
      { name: 'Telegram', href: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}` },
      { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(message)}` },
      { name: strings.shareEmail, href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(message)}` },
    ]
  }

  return (
    <>
      <IconButton icon="link" label={strings.copyLink} onClick={() => copy(url(), strings.linkCopied)} />
      <IconButton icon="copy" label={strings.copy} onClick={() => copy(text, strings.copied)} />
      <div className={styles.shareWrap} ref={menuRef}>
        <IconButton icon="share" label={strings.share} aria-expanded={menuOpen} aria-haspopup="menu" onClick={share} />
        {menuOpen && (
          <div className={styles.menu} role="menu">
            {targets().map((t) => (
              <a key={t.name} role="menuitem" href={t.href} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
                {t.name}
              </a>
            ))}
            <button type="button" role="menuitem" onClick={() => copy(url(), strings.linkCopied)}>
              {strings.copyLink}
            </button>
          </div>
        )}
      </div>
      <div className={styles.toast} role="status" data-visible={toast ? true : undefined}>
        {toast}
      </div>
    </>
  )
}
