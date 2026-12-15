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

// Для поиска: «хисоб» находит «ҳисоб», «елка» — «ёлка».
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ёҳҷқғӣӯ–—]/g, (ch) => FOLD[ch]!)
    .replace(/\s+/g, ' ')
}
