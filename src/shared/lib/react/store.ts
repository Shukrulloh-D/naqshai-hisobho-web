import { useSyncExternalStore } from 'react'

/**
 * Маленькое глобальное хранилище без библиотек. Состояние живет вне React,
 * компоненты подписываются через useSyncExternalStore.
 */
export interface Store<T> {
  get: () => T
  set: (update: T | ((prev: T) => T)) => void
  subscribe: (listener: () => void) => () => void
  /** Состояние, которое видит сервер при пререндере (и React при гидратации). */
  serverSnapshot: T
}

export function createStore<T>(initial: T): Store<T> {
  let state = initial
  const listeners = new Set<() => void>()
  return {
    get: () => state,
    set: (update) => {
      const next = typeof update === 'function' ? (update as (prev: T) => T)(state) : update
      if (Object.is(next, state)) return
      state = next
      listeners.forEach((l) => l())
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    serverSnapshot: initial,
  }
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, () => store.serverSnapshot)
}
