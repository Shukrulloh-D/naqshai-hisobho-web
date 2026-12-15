'use client'

import { preferences, usePreferences, useStrings } from '@/entities/preferences'
import { IconButton } from '@/shared/ui'

export function FavoriteButton({ accountKey }: { accountKey: string }) {
  const { favorites } = usePreferences()
  const { strings } = useStrings()
  const active = favorites.includes(accountKey)

  return (
    <IconButton
      icon={active ? 'star' : 'starBorder'}
      label={active ? strings.removeFromFavorites : strings.addToFavorites}
      aria-pressed={active}
      style={{ color: active ? 'var(--favorite)' : 'var(--outline)' }}
      onClick={() => preferences.toggleFavorite(accountKey)}
    />
  )
}
