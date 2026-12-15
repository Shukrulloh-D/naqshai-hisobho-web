import { describe, expect, it } from 'vitest'
import { DEFAULT_PREFERENCES, parsePreferences } from './schema'

describe('parsePreferences', () => {
  it('пустое или битое хранилище — значения по умолчанию', () => {
    expect(parsePreferences(null)).toEqual(DEFAULT_PREFERENCES)
    expect(parsePreferences('{oops')).toEqual(DEFAULT_PREFERENCES)
  })

  it('неизвестные значения заменяются, правильные сохраняются', () => {
    const p = parsePreferences(JSON.stringify({ language: 'ru', theme: 'pink', domain: 'budget', favorites: [1] }))
    expect(p.language).toBe('ru')
    expect(p.theme).toBe('system')
    expect(p.domain).toBe('budget')
    expect(p.favorites).toEqual([])
  })
})
