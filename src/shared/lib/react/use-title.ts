import { useEffect } from 'react'
import { APP_BRAND } from '@/shared/config'

// Заголовок вкладки на выбранном языке (в HTML он таджикский).
export function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · ${APP_BRAND}`
  }, [title])
}
