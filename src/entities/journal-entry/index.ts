import data from './entries.json'
import type { EntryTopic } from './types'

export const ENTRY_TOPICS: EntryTopic[] = data
export { filterTopics } from './filter'
export type { EntryTopic, JournalEntry } from './types'
