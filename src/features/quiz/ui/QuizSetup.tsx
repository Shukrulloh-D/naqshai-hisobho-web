'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { sectionLabel, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config'
import { Button, Chip, ChipRow } from '@/shared/ui'
import { OPTIONS_PER_QUESTION, quizPool, quizSizes } from '../model/generate'
import { configKey, useQuizRecords } from '../model/records'
import { MAX_QUIZ_SIZE, QUIZ_SIZES, type QuizConfig, type QuizSource } from '../model/types'
import styles from './QuizSetup.module.css'

interface QuizSetupProps {
  catalog: Catalog
  onStart: (config: QuizConfig) => void
}

// Все уже выбрано: план, открытый в списке, прошлая тема и количество. Можно сразу начинать.
export function QuizSetup({ catalog, onStart }: QuizSetupProps) {
  const { strings, language } = useStrings()
  const { domain: listDomain, favorites } = usePreferences()
  const { best, last, mistakes } = useQuizRecords()
  const [config, setConfig] = useState<QuizConfig>(() => ({
    domain: listDomain,
    section: last?.domain === listDomain ? last.section : null,
    source: 'all',
    size: last?.size ?? QUIZ_SIZES[0],
  }))
  const update = (change: Partial<QuizConfig>) => setConfig((c) => ({ ...c, ...change }))

  // Разделы, где слишком мало счетов для четырех вариантов, не показываем.
  const sections = catalog
    .sections(config.domain)
    .filter((s) => quizPool(catalog, { domain: config.domain, section: s.account.key }, language).length >= OPTIONS_PER_QUESTION)
  const section = sections.some((s) => s.account.key === config.section) ? config.section : null
  const pool = quizPool(catalog, { domain: config.domain, section }, language)
  const countOf = (keys: string[]) => pool.filter((e) => keys.includes(e.account.key)).length
  const counts: Record<QuizSource, number> = { all: pool.length, mistakes: countOf(mistakes), favorites: countOf(favorites) }
  const sources = (['all', 'mistakes', 'favorites'] as const).filter((s) => s === 'all' || counts[s] > 0)
  const source = sources.includes(config.source) ? config.source : 'all'
  const count = counts[source]
  const sizes = quizSizes(count)
  const size = sizes.findLast((s) => s <= config.size) ?? sizes[0]!
  const tooFew = pool.length < OPTIONS_PER_QUESTION
  const effective = tooFew ? null : { ...config, section, source, size }
  const record = source === 'all' && effective && best[configKey(effective)]
  const sourceLabel = { all: strings.allSections, mistakes: strings.quizMistakes, favorites: strings.favorites }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (effective) onStart(effective)
  }

  return (
    <form className={styles.setup} onSubmit={submit}>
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

      {/* Новичку выбирать не из чего: строка появляется с первой ошибкой или звездочкой. */}
      {sources.length > 1 && (
        <Setting title={strings.quizSource}>
          <ChipRow wrap>
            {sources.map((s) => (
              <Chip key={s} selected={s === source} onClick={() => update({ source: s })}>
                {s === 'all' ? sourceLabel.all : `${sourceLabel[s]} · ${counts[s]}`}
              </Chip>
            ))}
          </ChipRow>
        </Setting>
      )}

      {sizes.length > 1 && (
        <Setting title={strings.quizSize}>
          <ChipRow wrap>
            {sizes.map((s) => (
              <Chip key={s} selected={s === size} onClick={() => update({ size: s })}>
                {s === count && count <= MAX_QUIZ_SIZE ? `${strings.allSections} · ${s}` : s}
              </Chip>
            ))}
          </ChipRow>
        </Setting>
      )}

      <div className={styles.start}>
        <p className={styles.best}>{tooFew ? strings.quizTooFew : record && strings.quizBest(record.correct, record.total)}</p>
        <Button variant="filled" className={styles.startButton} disabled={!effective} type="submit">
          {strings.quizStart}
        </Button>
        <p className={styles.keys}>{strings.quizKeysHint}</p>
      </div>
    </form>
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
