import type { MetadataRoute } from 'next'
import { APP_BRAND } from '@/shared/config'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_BRAND,
    short_name: APP_BRAND,
    description: 'Нақшаи ҳисобҳои муҳосибии Ҷумҳурии Тоҷикистон · План счетов Республики Таджикистан',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f9f4',
    theme_color: '#1e6b45',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
