import type { Metadata } from 'next'
import { SettingsView } from '@/views/settings'

export const metadata: Metadata = { title: 'Танзимот · Настройки' }

export default function SettingsPage() {
  return <SettingsView />
}
