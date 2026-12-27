import { resolveDescription, type Entry } from '@/entities/account'
import { useStrings } from '@/entities/preferences'
import { plainWords } from '../model/plain-words'
import styles from './AccountNote.module.css'

// Счет прямо в тесте: группа и описание, без перехода на другую страницу.
export function AccountNote({ entry, id }: { entry: Entry; id?: string }) {
  const { strings, language } = useStrings()
  const ancestors = []
  for (let node = entry.parent; node; node = node.parent) ancestors.unshift(node.account)
  const { text, group, inRussian } = resolveDescription(entry.account, ancestors, language)

  const plain = plainWords(entry)

  return (
    <div className={styles.note} id={id}>
      {group && <p className={styles.muted}>{strings.groupDescription(group.number)}</p>}
      {inRussian && <p className={styles.muted}>{strings.officialTextInRussian}</p>}
      <p className={styles.text} lang={inRussian ? 'ru' : undefined}>
        {text || strings.noDescription}
      </p>
      {plain && (
        <div className={styles.plain}>
          <p className={styles.plainTitle}>{strings.quizPlainWords}</p>
          <p>{plain[language]}</p>
        </div>
      )}
    </div>
  )
}
