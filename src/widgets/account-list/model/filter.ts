import { createStore, useStore } from '@/shared/lib/react'

/** Фильтр списка. Живет вне компонента, поэтому сохраняется при переходах между страницами. */
export interface ListFilter {
  query: string
  onlyFavorites: boolean
  /** Ключ выбранного раздела или null — весь план. */
  section: string | null
}

const store = createStore<ListFilter>({ query: '', onlyFavorites: false, section: null })

export function useListFilter(): ListFilter {
  return useStore(store)
}

export const filterActions = {
  setQuery: (query: string) => store.set((f) => ({ ...f, query })),
  setOnlyFavorites: (onlyFavorites: boolean) => store.set((f) => ({ ...f, onlyFavorites })),
  setSection: (section: string | null) => store.set((f) => ({ ...f, section })),
}
