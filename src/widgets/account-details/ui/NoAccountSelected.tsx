'use client'

import { useStrings } from '@/entities/preferences'
import { CenteredMessage, Logo } from '@/shared/ui'

export function NoAccountSelected() {
  const { strings } = useStrings()
  return (
    <CenteredMessage fill>
      <Logo size={72} />
      {strings.chooseAccount}
    </CenteredMessage>
  )
}
