import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { BOOT_SCRIPT, PreferencesSync } from '@/entities/preferences'
import { APP_BRAND } from '@/shared/config'
import { WelcomeDialog } from '@/widgets/welcome'
import '@/app/styles/globals.css'

export const metadata: Metadata = {
  title: { default: `${APP_BRAND} — Нақшаи ҳисобҳо · План счетов`, template: `%s · ${APP_BRAND}` },
  description:
    'Планы бухгалтерских счетов Республики Таджикистан на таджикском, русском и английском: кредитные и исламские кредитные организации, предприятия, бюджетные учреждения.',
  applicationName: APP_BRAND,
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f9f4' },
    { media: '(prefers-color-scheme: dark)', color: '#101511' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // BOOT_SCRIPT меняет атрибуты <html> до гидратации
    <html lang="tg" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <PreferencesSync />
        {children}
        <WelcomeDialog />
      </body>
    </html>
  )
}
