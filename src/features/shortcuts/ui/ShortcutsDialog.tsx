'use client'

import { useEffect } from 'react'
import { useStrings } from '@/entities/preferences'
import { isTyping } from '@/shared/lib'
import { IconButton } from '@/shared/ui'
import styles from './ShortcutsDialog.module.css'

const DIALOG_ID = 'shortcuts'
const KEYS = {
  search: ['/', 'Ctrl K'],
  move: ['↑', '↓'],
  open: ['Enter'],
  favorite: ['F'],
  close: ['Esc'],
  help: ['?'],
}

const dialog = () => document.getElementById(DIALOG_ID) as HTMLDialogElement | null

export function openShortcuts() {
  const element = dialog()
  if (element && !element.open) element.showModal()
}

// Список клавиш: «?» на любой странице или кнопка в настройках.
export function ShortcutsDialog() {
  const { strings } = useStrings()

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== '?' || event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return
      event.preventDefault()
      openShortcuts()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    // Клик по фону попадает в сам <dialog>, а не в его содержимое.
    <dialog
      id={DIALOG_ID}
      className={styles.dialog}
      aria-labelledby="shortcuts-title"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className={styles.body}>
        <header>
          <h2 id="shortcuts-title">{strings.shortcuts}</h2>
          <IconButton icon="clear" label={strings.close} onClick={() => dialog()?.close()} />
        </header>
        <dl>
          {Object.entries(KEYS).map(([name, keys]) => (
            <div key={name}>
              <dt>{strings.shortcutName[name as keyof typeof KEYS]}</dt>
              <dd>
                {keys.map((key) => (
                  <kbd key={key}>{key}</kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  )
}
