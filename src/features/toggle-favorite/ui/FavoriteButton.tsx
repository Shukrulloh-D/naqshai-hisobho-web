'use client'

import { preferencesActions, usePreferences, useStrings } from '@/entities/preferences'
import { cx } from '@/shared/lib'
import { IconButton } from '@/shared/ui'
import styles from './FavoriteButton.module.css'

export function FavoriteButton({ accountKey }: { accountKey: string }) {
  const { favorites } = usePreferences()
  const { strings } = useStrings()
  const active = favorites.includes(accountKey)
  return (
    <IconButton
      icon={active ? 'star' : 'starBorder'}
      label={active ? strings.removeFromFavorites : strings.addToFavorites}
      aria-pressed={active}
      className={cx(styles.star, active && styles.active)}
      onClick={() => preferencesActions.toggleFavorite(accountKey)}
    />
  )
}
