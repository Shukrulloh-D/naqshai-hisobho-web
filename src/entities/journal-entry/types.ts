import type { Localized } from '@/shared/i18n'

// Проводка: какие счета в дебете и кредите. Несколько счетов в одной ячейке — варианты на выбор.
export interface JournalEntry {
  debit: string[]
  credit: string[]
  text: Localized
  // Страница PDF распоряжения №41: таджикский и русский тексты идут в одном файле.
  page: { tj: number; ru: number }
}

export interface EntryTopic {
  id: string
  title: Localized
  entries: JournalEntry[]
}
