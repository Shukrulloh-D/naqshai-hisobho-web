import type { ReactNode } from 'react'
import { PreferencesSync } from '@/entities/preferences'
import { WelcomeDialog } from '@/widgets/welcome'

/** Глобальные «невидимые» компоненты приложения. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      <PreferencesSync />
      {children}
      <WelcomeDialog />
    </>
  )
}
