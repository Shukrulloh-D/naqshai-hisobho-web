'use client'

import { preferencesActions, usePreferences, useStrings } from '@/entities/preferences'
import { TEXT_SIZES, THEME_MODES } from '@/shared/config/appearance'
import { LANGUAGE_NATIVE_NAME, LANGUAGES } from '@/shared/i18n'
import { ChoiceGroup } from '@/shared/ui'

/** Язык, тема и размер шрифта. */
export function PreferencesForm() {
  const { language, theme, textSize } = usePreferences()
  const { strings } = useStrings()
  return (
    <>
      <ChoiceGroup
        title={strings.language}
        value={language}
        options={LANGUAGES}
        labelOf={(l) => LANGUAGE_NATIVE_NAME[l]}
        onChange={preferencesActions.setLanguage}
      />
      <ChoiceGroup
        title={strings.theme}
        value={theme}
        options={THEME_MODES}
        labelOf={(t) => strings.themeName[t]}
        onChange={preferencesActions.setTheme}
      />
      <ChoiceGroup
        title={strings.textSize}
        value={textSize}
        options={TEXT_SIZES}
        labelOf={(s) => strings.textSizeName[s]}
        onChange={preferencesActions.setTextSize}
      />
    </>
  )
}
