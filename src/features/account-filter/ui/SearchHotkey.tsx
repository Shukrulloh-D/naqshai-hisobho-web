'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { accountFilter } from '../model/filter'

// «/» или Ctrl+K (⌘K на Mac) — поиск по справочнику с любой страницы сайта.
export function SearchHotkey() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const ctrlK = (event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k'
      const slash = event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
      if (!ctrlK && !slash) return
      // «/» внутри поля ввода — это просто символ.
      if (slash && isTyping(event.target)) return
      event.preventDefault()
      accountFilter.requestFocus()
      if (!pathname.startsWith('/account')) router.push('/accounts')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pathname, router])

  return null
}

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
}
