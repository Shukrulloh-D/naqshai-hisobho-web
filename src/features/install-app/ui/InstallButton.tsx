'use client'

import { useStrings } from '@/entities/preferences'
import { Button, Icon } from '@/shared/ui'
import { install, useInstallPrompt } from '../model/install'

// Видна, только когда браузер готов установить сайт как приложение.
export function InstallButton({ className }: { className?: string }) {
  const { strings } = useStrings()
  const prompt = useInstallPrompt()
  if (!prompt) return null
  return (
    <Button className={className} onClick={install}>
      <Icon name="download" size={20} />
      {strings.install}
    </Button>
  )
}
