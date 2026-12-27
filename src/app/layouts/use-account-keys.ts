import { useEffect } from 'react'
import { openInCatalog, planHref, toKey, type CatalogLocation } from '@/entities/account'
import { preferences } from '@/entities/preferences'
import { isTyping } from '@/shared/lib'

// Открыт счет: F — в избранное, Esc — закрыть. KeyF — место клавиши, поэтому работает и в русской раскладке.
export function useAccountKeys({ domain, slug }: CatalogLocation) {
  useEffect(() => {
    if (!domain || !slug) return
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return
      if (document.querySelector('dialog[open], [role="menu"]')) return
      if (event.code === 'KeyF') preferences.toggleFavorite(toKey(domain!, slug!))
      if (event.key === 'Escape') openInCatalog(planHref(domain!))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [domain, slug])
}
