'use client'

import { DATA_URL } from '@/shared/config/site'
import { createStore, useStore } from '@/shared/lib/react'
import { Catalog } from './catalog'
import type { AccountRecord } from './types'

export type CatalogState =
  | { status: 'idle' | 'loading' | 'error'; catalog: null }
  | { status: 'ready'; catalog: Catalog }

const store = createStore<CatalogState>({ status: 'idle', catalog: null })

/** Загружает справочник в браузере один раз (повторно — только после ошибки). */
export async function loadCatalog(): Promise<void> {
  const { status } = store.get()
  if (status === 'loading' || status === 'ready') return
  store.set({ status: 'loading', catalog: null })
  try {
    const response = await fetch(DATA_URL)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const records = (await response.json()) as AccountRecord[]
    store.set({ status: 'ready', catalog: Catalog.fromRecords(records) })
  } catch (error) {
    console.error('Не удалось загрузить справочник', error)
    store.set({ status: 'error', catalog: null })
  }
}

/** Состояние справочника. Загрузку запускает тот, кому он нужен: `useEffect(() => { loadCatalog() }, [])`. */
export function useCatalog(): CatalogState {
  return useStore(store)
}
