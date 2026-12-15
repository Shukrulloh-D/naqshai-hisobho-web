import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { AppProviders } from '@/app'
import { PREFERENCES_BOOT_SCRIPT } from '@/entities/preferences'
import { APP_BRAND } from '@/shared/config/site'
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
    // Атрибуты <html> меняет скрипт ниже до гидратации — это ожидаемо.
    <html lang="tg" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_BOOT_SCRIPT }} />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
