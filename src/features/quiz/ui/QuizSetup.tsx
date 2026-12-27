'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { sectionLabel, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config'
import { Button, Chip, ChipRow, Icon, type IconName } from '@/shared/ui'
import { inRange, OPTIONS_PER_QUESTION, quizPool, quizSizes } from '../model/generate'
import { dayNumber, isLearned, matchesSource } from '../model/memory'
import { configKey, useQuizRecords } from '../model/records'
import { examMinutes } from '../model/session'
import { MAX_QUIZ_SIZE, QUIZ_MODES, QUIZ_SIZES, QUIZ_SOURCES, type NumberRange, type QuizConfig, type QuizMode, type QuizSource } from '../model/types'
import styles from './QuizSetup.module.css'

const MODE_ICONS: Record<QuizMode, IconName> = { train: 'bolt', exam: 'timer', cards: 'layers' }

interface QuizSetupProps {
  catalog: Catalog
  onStart: (config: QuizConfig) => void
}

// Все уже выбрано: план, открытый в списке, прошлая тема и количество. Можно сразу начинать.
export function QuizSetup({ catalog, onStart }: QuizSetupProps) {
  const { strings, language } = useStrings()
  const { domain: listDomain, favorites } = usePreferences()
  const { best, last, memory } = useQuizRecords()
  const [config, setConfig] = useState<QuizConfig>(() => ({
    mode: last?.mode ?? 'train',
    timed: last?.timed ?? false,
    domain: listDomain,
    section: last?.domain === listDomain ? last.section : null,
    range: last?.domain === listDomain ? last.range : null,
    source: 'all',
    size: last?.size ?? QUIZ_SIZES[0],
  }))
  const [today] = useState(() => dayNumber())
  const update = (change: Partial<QuizConfig>) => setConfig((c) => ({ ...c, ...change }))

  // Разделы, где слишком мало счетов для четырех вариантов, не показываем.
  const sections = catalog
    .sections(config.domain)
    .filter((s) => quizPool(catalog, { domain: config.domain, section: s.account.key }, language).length >= OPTIONS_PER_QUESTION)
  const section = sections.some((s) => s.account.key === config.section) ? config.section : null
  const sectionPool = quizPool(catalog, { domain: config.domain, section }, language)
  const pool = sectionPool.filter((e) => inRange(e.account.number, config.range))
  const countOf = (s: QuizSource) => pool.filter((e) => matchesSource(s, e.account.key, memory, favorites, today)).length
  const counts = Object.fromEntries(QUIZ_SOURCES.map((s) => [s, countOf(s)])) as Record<QuizSource, number>
  const learned = pool.filter((e) => isLearned(memory[e.account.key])).length
  // Пока все счета новые, «Новые» — то же самое, что «Все».
  const sources = QUIZ_SOURCES.filter((s) => s === 'all' || (counts[s] > 0 && counts[s] < pool.length))
  const source = sources.includes(config.source) ? config.source : 'all'
  const count = counts[source]
  const sizes = quizSizes(count)
  const size = sizes.findLast((s) => s <= config.size) ?? sizes[0]!
  const tooFew = sectionPool.length < OPTIONS_PER_QUESTION
  const effective = tooFew || count === 0 ? null : { ...config, section, source, size }
  const record = source === 'all' && config.mode !== 'cards' && effective && best[configKey(effective)]
  const sourceLabel: Record<QuizSource, string> = {
    all: strings.allSections,
    new: strings.quizNew,
    mistakes: strings.quizMistakes,
    review: strings.quizReviewDue,
    favorites: strings.favorites,
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (effective) onStart(effective)
  }

  return (
    <form className={styles.setup} onSubmit={submit}>
      <p className={styles.lead}>{strings.quizLead}</p>

      <div className={styles.modes} role="group">
        {QUIZ_MODES.map((mode) => (
          <button key={mode} type="button" aria-pressed={mode === config.mode} onClick={() => update({ mode })}>
            <Icon name={MODE_ICONS[mode]} size={22} />
            <strong>{strings.quizModes[mode][0]}</strong>
            <span>{strings.quizModes[mode][1]}</span>
          </button>
        ))}
      </div>

      {config.mode === 'exam' && (
        <Setting title={strings.quizTimeLimit}>
          <ChipRow wrap>
            {[false, true].map((timed) => (
              <Chip key={String(timed)} selected={timed === config.timed} onClick={() => update({ timed })}>
                {timed ? strings.quizMinutes(examMinutes(size)) : strings.quizNoLimit}
              </Chip>
            ))}
          </ChipRow>
        </Setting>
      )}

      <Setting title={strings.chart}>
        <ChipRow wrap>
          {ACCOUNT_DOMAINS.map((d) => (
            <Chip key={d} variant="filled" selected={d === config.domain} onClick={() => update({ domain: d, section: null, range: null })}>
              {strings.domainShort[d]}
            </Chip>
          ))}
        </ChipRow>
      </Setting>

      <Setting title={strings.quizSection}>
        <ChipRow wrap>
          <Chip selected={!section} onClick={() => update({ section: null, range: null })}>
            {strings.allSections}
          </Chip>
          {sections.map(({ account }) => (
            <Chip
              key={account.key}
              selected={section === account.key}
              title={`${account.number} · ${account.name[language]}`}
              onClick={() => update({ section: account.key, range: null })}
            >
              {sectionLabel(account.name[language])}
            </Chip>
          ))}
        </ChipRow>
        {learned > 0 && (
          <div className={styles.learned}>
            <span>{strings.quizLearned(learned, pool.length)}</span>
            <progress value={learned} max={pool.length} aria-hidden="true" />
          </div>
        )}
      </Setting>

      <Setting title={strings.quizRange}>
        <RangeFields numbers={sectionPool.map((e) => e.account.number)} count={pool.length} range={config.range} onChange={(range) => update({ range })} />
      </Setting>

      {/* Новичку выбирать не из чего: строка появляется с первым ответом или звездочкой. */}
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
        <p className={styles.best}>{tooFew ? strings.quizTooFew : count === 0 ? strings.quizRangeEmpty : record && strings.quizBest(record.correct, record.total)}</p>
        <Button variant="filled" className={styles.startButton} disabled={!effective} type="submit">
          {strings.quizStart}
        </Button>
      </div>
    </form>
  )
}

interface RangeFieldsProps {
  numbers: string[]
  count: number
  range: NumberRange | null
  onChange: (range: NumberRange | null) => void
}

// Пустые поля — весь раздел: его границы видны в подсказках полей.
function RangeFields({ numbers, count, range, onChange }: RangeFieldsProps) {
  const { strings } = useStrings()
  const sorted = [...numbers].sort()
  const limits = { from: sorted[0] ?? '', to: sorted.at(-1) ?? '' }
  const change = (side: keyof NumberRange, value: string) => {
    const next = { from: '', to: '', ...range, [side]: value.replace(/\D/g, '').slice(0, limits.to.length) }
    onChange(next.from || next.to ? next : null)
  }
  return (
    <div className={styles.range}>
      {(['from', 'to'] as const).map((side) => (
        <label key={side}>
          <span>{side === 'from' ? strings.quizRangeFrom : strings.quizRangeTo}</span>
          <input
            inputMode="numeric"
            autoComplete="off"
            value={range?.[side] ?? ''}
            placeholder={limits[side]}
            onChange={(e) => change(side, e.target.value)}
          />
        </label>
      ))}
      <output>{strings.quizRangeCount(count)}</output>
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
