'use client'

import { DATA_URL } from '@/shared/config'
import { createStore, useStore } from '@/shared/lib/react'
import { Catalog } from './catalog'

type CatalogState = { status: 'idle' | 'loading' | 'error'; catalog: null } | { status: 'ready'; catalog: Catalog }

const store = createStore<CatalogState>({ status: 'idle', catalog: null })

export async function loadCatalog() {
  if (store.get().status === 'loading' || store.get().status === 'ready') return
  store.set({ status: 'loading', catalog: null })
  try {
    const response = await fetch(DATA_URL)
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
    store.set({ status: 'ready', catalog: Catalog.fromRecords(await response.json()) })
  } catch (error) {
    console.error('Failed to load accounts', error)
    store.set({ status: 'error', catalog: null })
  }
}

export function useCatalog() {
  return useStore(store)
}
