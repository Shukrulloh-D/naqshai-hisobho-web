import type { MetadataRoute } from 'next'
import { APP_BRAND } from '@/shared/config'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: APP_BRAND,
    short_name: 'Hisobho',
    description: 'Нақшаи ҳисобҳои муҳосибии Ҷумҳурии Тоҷикистон · План счетов Республики Таджикистан',
    lang: 'tg',
    // С иконки открывается сразу справочник; лендинг — для тех, кто пришел на сайт.
    start_url: '/accounts/',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    categories: ['finance', 'education', 'reference'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [{ name: 'Тест', url: '/quiz/', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] }],
  }
}
