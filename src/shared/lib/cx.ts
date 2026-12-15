/** Склеивает CSS-классы, пропуская пустые: cx('a', ok && 'b'). */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
