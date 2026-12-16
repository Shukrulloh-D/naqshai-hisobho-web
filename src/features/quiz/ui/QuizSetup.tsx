'use client'

import { useState, type ReactNode } from 'react'
import { sectionLabel, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS, QUIZ_MODES } from '@/shared/config'
import { Button, Chip, ChipRow } from '@/shared/ui'
import { OPTIONS_PER_QUESTION, quizPool } from '../model/generate'
import { configKey, useQuizRecords } from '../model/records'
import { QUIZ_SIZES, type QuizConfig } from '../model/types'
import styles from './QuizSetup.module.css'

interface QuizSetupProps {
  catalog: Catalog
  onStart: (config: QuizConfig) => void
}

export function QuizSetup({ catalog, onStart }: QuizSetupProps) {
  const { strings, language } = useStrings()
  const { domain: listDomain } = usePreferences()
  const records = useQuizRecords()
  const [config, setConfig] = useState<QuizConfig>(
    () => records.last ?? { domain: listDomain, section: null, mode: 'mixed', size: QUIZ_SIZES[0] },
  )
  const update = (change: Partial<QuizConfig>) => setConfig((c) => ({ ...c, ...change }))

  // Разделы, где слишком мало счетов для четырех вариантов, не показываем.
  const sections = catalog
    .sections(config.domain)
    .filter((s) => quizPool(catalog, { domain: config.domain, section: s.account.key }, language).length >= OPTIONS_PER_QUESTION)
  const section = sections.some((s) => s.account.key === config.section) ? config.section : null
  const poolSize = quizPool(catalog, { domain: config.domain, section }, language).length
  const sizes = poolSize > QUIZ_SIZES.at(-1)! ? [...QUIZ_SIZES] : [...QUIZ_SIZES.filter((s) => s < poolSize), poolSize]
  const size = Math.min(config.size, poolSize)
  const effective = { ...config, section, size }
  const best = records.best[configKey(effective)]

  return (
    <div className={styles.setup}>
      <p className={styles.intro}>{strings.quizIntro}</p>

      <Field title={strings.chart}>
        <ChipRow>
          {ACCOUNT_DOMAINS.map((d) => (
            <Chip key={d} variant="filled" selected={d === config.domain} onClick={() => update({ domain: d, section: null })}>
              {strings.domainShort[d]}
            </Chip>
          ))}
        </ChipRow>
      </Field>

      <Field title={strings.quizSection}>
        <ChipRow>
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
      </Field>

      <Field title={strings.quizModeTitle}>
        <ChipRow>
          {QUIZ_MODES.map((mode) => (
            <Chip key={mode} selected={config.mode === mode} onClick={() => update({ mode })}>
              {strings.quizMode[mode]}
            </Chip>
          ))}
        </ChipRow>
      </Field>

      <Field title={strings.quizSize}>
        <ChipRow>
          {sizes.map((s) => (
            <Chip key={s} selected={s === size} onClick={() => update({ size: s })}>
              {String(s)}
            </Chip>
          ))}
        </ChipRow>
      </Field>

      <div className={styles.start}>
        <Button
          variant="filled"
          className={styles.startButton}
          disabled={poolSize < OPTIONS_PER_QUESTION}
          onClick={() => onStart(effective)}
        >
          {strings.quizStart}
        </Button>
        <p className={styles.best}>
          {poolSize < OPTIONS_PER_QUESTION ? strings.quizTooFew : best && strings.quizBest(best.correct, best.total)}
        </p>
      </div>
    </div>
  )
}

function Field({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.field}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
