import { useEffect, type RefObject } from 'react'

// ↑ и ↓ ходят по строкам списка, Enter открывает счет (это обычная ссылка).
// Из поля поиска ↓ ведет на первую строку, а ↑ с первой строки возвращает в поиск.
export function useListArrows(panel: RefObject<HTMLElement | null>) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const root = panel.current
      const active = document.activeElement
      if (!root || getComputedStyle(root).visibility === 'hidden') return
      const search = root.querySelector<HTMLInputElement>('input[type="search"]')
      const inSearch = active === search
      // Фокус в карточке справа: стрелки прокручивают ее, как обычно.
      if (!inSearch && active !== document.body && !root.contains(active)) return

      const rows = [...root.querySelectorAll<HTMLElement>('[data-row] > a')]
      const current = rows.indexOf(active as HTMLElement)
      const from = current >= 0 ? current : inSearch ? -1 : rows.findIndex((row) => row.ariaCurrent === 'page')
      const target = event.key === 'ArrowDown' ? rows[from + 1] : from > 0 ? rows[from - 1] : from === 0 ? search : null
      if (!target) return
      event.preventDefault()
      target.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel])
}
