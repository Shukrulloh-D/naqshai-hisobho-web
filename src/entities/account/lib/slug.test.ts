import { describe, expect, it } from 'vitest'
import { accountHref, parseCatalogPath, planHref } from './slug'

describe('адреса справочника', () => {
  it('план, потом номер; тире диапазона — дефис', () => {
    expect(planHref('budget')).toBe('/accounts/budget')
    expect(accountHref('business', '10100–10930')).toBe('/accounts/business/10100-10930')
  })

  it('разбирает адрес со слешем в конце и без него', () => {
    expect(parseCatalogPath('/accounts/')).toEqual({})
    expect(parseCatalogPath('/accounts/credit')).toEqual({ domain: 'credit' })
    expect(parseCatalogPath('/accounts/credit/10101/')).toEqual({ domain: 'credit', slug: '10101' })
  })

  it('чужие адреса — null', () => {
    for (const path of ['/', '/quiz/', '/account/10101/', '/accounts/unknown/', '/accounts/credit/1/2/']) {
      expect(parseCatalogPath(path)).toBeNull()
    }
  })
})
