'use client'

import { DATA_URL } from '@/shared/config'
import { createStore, useStore } from '@/shared/lib/react'
import { Catalog } from './catalog'

type CatalogState = { status: 'idle' | 'loading' | 'error'; catalog: null } | { status: 'ready'; catalog: Catalog }

const store = createStore<CatalogState>({ status: 'idle', catalog: null })
let pending: Promise<Catalog | null> | null = null

// Справочник скачивается один раз; повторные вызовы получают тот же результат.
export function loadCatalog(): Promise<Catalog | null> {
  pending ??= fetchCatalog()
  return pending
}

async function fetchCatalog() {
  store.set({ status: 'loading', catalog: null })
  try {
    const response = await fetch(DATA_URL)
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
    const catalog = Catalog.fromRecords(await response.json())
    store.set({ status: 'ready', catalog })
    return catalog
  } catch (error) {
    console.error('Failed to load accounts', error)
    store.set({ status: 'error', catalog: null })
    pending = null // «Повторить» попробует снова
    return null
  }
}

export function isCatalogReady() {
  return store.get().status === 'ready'
}

export function useCatalog() {
  return useStore(store)
}
