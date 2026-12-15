/** Буквы, которые при поиске считаются одинаковыми: «хисоб» находит «ҳисоб», «ёлка» — «елка». */
const FOLD: Record<string, string> = {
  ё: 'е',
  ҳ: 'х',
  ҷ: 'ч',
  қ: 'к',
  ғ: 'г',
  ӣ: 'и',
  ӯ: 'у',
  '–': '-',
  '—': '-',
}

/** Нижний регистр, «свертка» таджикских букв и ё, все пробелы схлопываются в один. */
export function normalize(text: string): string {
  let result = ''
  let lastSpace = false
  for (const ch of text.toLowerCase()) {
    const folded = FOLD[ch] ?? ch
    if (/\s/.test(folded)) {
      if (!lastSpace) result += ' '
      lastSpace = true
    } else {
      result += folded
      lastSpace = false
    }
  }
  return result
}
