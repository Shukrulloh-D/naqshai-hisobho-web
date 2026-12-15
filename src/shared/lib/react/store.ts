import { useSyncExternalStore } from 'react'

export interface Store<T> {
  get: () => T
  set: (update: T | ((prev: T) => T)) => void
  subscribe: (listener: () => void) => () => void
  initial: T
}

export function createStore<T>(initial: T): Store<T> {
  let state = initial
  const listeners = new Set<() => void>()
  return {
    initial,
    get: () => state,
    set(update) {
      const next = typeof update === 'function' ? (update as (prev: T) => T)(state) : update
      if (Object.is(next, state)) return
      state = next
      listeners.forEach((listener) => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

// На сервере и при гидратации — начальное значение, чтобы HTML совпал.
export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, () => store.initial)
}
