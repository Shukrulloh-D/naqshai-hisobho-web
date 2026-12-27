import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { BOOT_SCRIPT, PreferencesSync } from '@/entities/preferences'
import { SearchHotkey } from '@/features/account-filter'
import { ServiceWorker } from '@/features/install-app'
import { ShortcutsDialog } from '@/features/shortcuts'
import { APP_BRAND, SITE_URL } from '@/shared/config'
import { WelcomeDialog } from '@/widgets/welcome'
import '@/app/styles/globals.css'

export const metadata: Metadata = {
  title: { default: `${APP_BRAND} — Нақшаи ҳисобҳо · План счетов`, template: `%s · ${APP_BRAND}` },
  description:
    'Планы бухгалтерских счетов Республики Таджикистан на таджикском, русском и английском: кредитные и исламские кредитные организации, предприятия, бюджетные учреждения.',
  applicationName: APP_BRAND,
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: APP_BRAND, type: 'website', locale: 'tg_TJ', alternateLocale: ['ru_RU', 'en_US'] },
  appleWebApp: { title: 'Hisobho', capable: true, statusBarStyle: 'default' },
  twitter: { card: 'summary' },
  // Подтверждение владения сайтом в Google Search Console.
  verification: { google: 'ivjrMueXbSWE5N1sWQExxZrlHHD0HRTP3ccE6gb_M_4' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#131816' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // BOOT_SCRIPT меняет атрибуты <html> до гидратации
    <html lang="tg" suppressHydrationWarning>
      <head>
        {/* Шрифт нужен сразу, иначе текст сначала появится системным */}
        {['latin', 'cyrillic', 'cyrillic-ext'].map((part) => (
          <link key={part} rel="preload" href={`/fonts/golos-${part}.woff2`} as="font" type="font/woff2" crossOrigin="" />
        ))}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <PreferencesSync />
        <SearchHotkey />
        <ServiceWorker />
        {children}
        <ShortcutsDialog />
        <WelcomeDialog />
      </body>
    </html>
  )
}
