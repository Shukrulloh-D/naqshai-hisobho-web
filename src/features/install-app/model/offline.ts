'use client'

import { createStore, useStore } from '@/shared/lib/react'

const store = createStore(false)

// true — все файлы сохранены, сайт откроется без интернета.
export function useOfflineReady() {
  return useStore(store)
}

export async function registerServiceWorker() {
  // В dev service worker мешал бы видеть правки.
  if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
  try {
    await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
    await navigator.serviceWorker.ready
    store.set(true)
  } catch (error) {
    console.error('Service worker', error)
  }
}
