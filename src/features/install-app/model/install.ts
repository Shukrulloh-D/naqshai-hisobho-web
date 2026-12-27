'use client'

import { createStore, useStore } from '@/shared/lib/react'

// Событие есть только в Chromium, в типах TypeScript его нет.
interface InstallPromptEvent extends Event {
  prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const store = createStore<InstallPromptEvent | null>(null)

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    store.set(event as InstallPromptEvent)
  })
  window.addEventListener('appinstalled', () => store.set(null))
}

export function useInstallPrompt() {
  return useStore(store)
}

export async function install() {
  const event = store.get()
  if (!event) return
  // Одно событие — один показ окна.
  store.set(null)
  await event.prompt()
}
