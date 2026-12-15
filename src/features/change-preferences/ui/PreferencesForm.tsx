'use client'

import { preferences, usePreferences, useStrings } from '@/entities/preferences'
import { TEXT_SIZES, THEME_MODES } from '@/shared/config'
import { LANGUAGE_NAME, LANGUAGES } from '@/shared/i18n'
import { ChoiceGroup } from '@/shared/ui'

export function PreferencesForm() {
  const { language, theme, textSize } = usePreferences()
  const { strings } = useStrings()

  return (
    <>
      <ChoiceGroup
        title={strings.language}
        value={language}
        options={LANGUAGES}
        labelOf={(l) => LANGUAGE_NAME[l]}
        onChange={preferences.setLanguage}
      />
      <ChoiceGroup
        title={strings.theme}
        value={theme}
        options={THEME_MODES}
        labelOf={(t) => strings.themeName[t]}
        onChange={preferences.setTheme}
      />
      <ChoiceGroup
        title={strings.textSize}
        value={textSize}
        options={TEXT_SIZES}
        labelOf={(s) => strings.textSizeName[s]}
        onChange={preferences.setTextSize}
      />
    </>
  )
}
