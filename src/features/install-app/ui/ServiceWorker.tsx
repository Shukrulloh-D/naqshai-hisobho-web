'use client'

import { useEffect } from 'react'
import '../model/install'
import { registerServiceWorker } from '../model/offline'

export function ServiceWorker() {
  useEffect(() => {
    registerServiceWorker()
  }, [])
  return null
}
