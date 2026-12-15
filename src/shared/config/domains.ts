/** Планы счетов в порядке показа. Коды совпадают с полем `domain` в accounts.json. */
export const ACCOUNT_DOMAINS = ['credit', 'islamic', 'business', 'budget'] as const

export type AccountDomain = (typeof ACCOUNT_DOMAINS)[number]

export function isAccountDomain(value: unknown): value is AccountDomain {
  return typeof value === 'string' && (ACCOUNT_DOMAINS as readonly string[]).includes(value)
}
