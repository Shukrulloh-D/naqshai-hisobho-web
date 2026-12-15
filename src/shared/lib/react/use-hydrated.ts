import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** false при пререндере и гидратации, true после — для того, что зависит от браузера. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}
