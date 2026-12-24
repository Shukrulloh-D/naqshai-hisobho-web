'use client'

import { useState, type ReactNode } from 'react'
import { sectionLabel, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config'
import { Button, Chip, ChipRow } from '@/shared/ui'
import { OPTIONS_PER_QUESTION, quizPool } from '../model/generate'
import { configKey, useQuizRecords } from '../model/records'
import { QUIZ_SIZES, type QuizConfig } from '../model/types'
import styles from './QuizSetup.module.css'

interface QuizSetupProps {
  catalog: Catalog
  onStart: (config: QuizConfig) => void
}

// Все уже выбрано: план, открытый в списке, прошлая тема и количество. Можно сразу начинать.
export function QuizSetup({ catalog, onStart }: QuizSetupProps) {
  const { strings, language } = useStrings()
  const { domain: listDomain } = usePreferences()
  const { best, last } = useQuizRecords()
  const [config, setConfig] = useState<QuizConfig>(() => ({
    domain: listDomain,
    section: last?.domain === listDomain ? last.section : null,
    size: last?.size ?? QUIZ_SIZES[0],
  }))
  const update = (change: Partial<QuizConfig>) => setConfig((c) => ({ ...c, ...change }))

  // Разделы, где слишком мало счетов для четырех вариантов, не показываем.
  const sections = catalog
    .sections(config.domain)
    .filter((s) => quizPool(catalog, { domain: config.domain, section: s.account.key }, language).length >= OPTIONS_PER_QUESTION)
  const section = sections.some((s) => s.account.key === config.section) ? config.section : null
  const poolSize = quizPool(catalog, { domain: config.domain, section }, language).length
  const sizes = poolSize > QUIZ_SIZES.at(-1)! ? [...QUIZ_SIZES] : [...QUIZ_SIZES.filter((s) => s < poolSize), poolSize]
  const size = sizes.findLast((s) => s <= config.size) ?? sizes[0]!
  const effective = { ...config, section, size }
  const record = best[configKey(effective)]
  const tooFew = poolSize < OPTIONS_PER_QUESTION

  return (
    <div className={styles.setup}>
      <Setting title={strings.chart}>
        <ChipRow wrap>
          {ACCOUNT_DOMAINS.map((d) => (
            <Chip key={d} variant="filled" selected={d === config.domain} onClick={() => update({ domain: d, section: null })}>
              {strings.domainShort[d]}
            </Chip>
          ))}
        </ChipRow>
      </Setting>

      <Setting title={strings.quizSection}>
        <ChipRow wrap>
          <Chip selected={!section} onClick={() => update({ section: null })}>
            {strings.allSections}
          </Chip>
          {sections.map(({ account }) => (
            <Chip
              key={account.key}
              selected={section === account.key}
              title={`${account.number} · ${account.name[language]}`}
              onClick={() => update({ section: account.key })}
            >
              {sectionLabel(account.name[language])}
            </Chip>
          ))}
        </ChipRow>
      </Setting>

      <Setting title={strings.quizSize}>
        <ChipRow wrap>
          {sizes.map((s) => (
            <Chip key={s} selected={s === size} onClick={() => update({ size: s })}>
              {s}
            </Chip>
          ))}
        </ChipRow>
      </Setting>

      <div className={styles.start}>
        <p className={styles.best}>{tooFew ? strings.quizTooFew : record && strings.quizBest(record.correct, record.total)}</p>
        <Button variant="filled" className={styles.startButton} disabled={tooFew} onClick={() => onStart(effective)}>
          {strings.quizStart}
        </Button>
        <p className={styles.keys}>{strings.quizKeysHint}</p>
      </div>
    </div>
  )
}

function Setting({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.setting}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
