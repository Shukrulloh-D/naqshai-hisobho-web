'use client'

import { useId, useState, type ReactNode } from 'react'
import { sectionLabel, type Catalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS, QUIZ_LEVELS, QUIZ_MODES } from '@/shared/config'
import { Button, Chip, ChipRow, Icon } from '@/shared/ui'
import { OPTIONS_PER_QUESTION, quizPool } from '../model/generate'
import { configKey, useQuizRecords } from '../model/records'
import { QUIZ_SIZES, type QuizConfig } from '../model/types'
import styles from './QuizSetup.module.css'

interface QuizSetupProps {
  catalog: Catalog
  onStart: (config: QuizConfig) => void
}

// Примерно 10 секунд на вопрос.
const minutesFor = (size: number) => Math.max(1, Math.round(size / 6))

export function QuizSetup({ catalog, onStart }: QuizSetupProps) {
  const { strings, language } = useStrings()
  const { domain: listDomain } = usePreferences()
  const records = useQuizRecords()
  const [config, setConfig] = useState<QuizConfig>(
    () => records.last ?? { domain: listDomain, section: null, mode: 'mixed', level: 'easy', size: QUIZ_SIZES[0] },
  )
  const update = (change: Partial<QuizConfig>) => setConfig((c) => ({ ...c, ...change }))

  // Разделы, где слишком мало счетов для четырех вариантов, не показываем.
  const sections = catalog
    .sections(config.domain)
    .filter((s) => quizPool(catalog, { domain: config.domain, section: s.account.key }, language).length >= OPTIONS_PER_QUESTION)
  const section = sections.some((s) => s.account.key === config.section) ? config.section : null
  const pool = quizPool(catalog, { domain: config.domain, section }, language)
  const sizes = pool.length > QUIZ_SIZES.at(-1)! ? [...QUIZ_SIZES] : [...QUIZ_SIZES.filter((s) => s < pool.length), pool.length]
  const size = Math.min(config.size, pool.length)
  const effective = { ...config, section, size }
  const best = records.best[configKey(effective)]
  const tooFew = pool.length < OPTIONS_PER_QUESTION

  // Пример вопроса — на настоящем счете из выбранного раздела.
  const sample = pool.find((e) => e.depth > 0 && e.account.name[language].length < 40) ?? pool[0]

  return (
    <div className={styles.setup}>
      <p className={styles.intro}>{strings.quizIntro}</p>

      <Step number={1} title={strings.quizStepWhat}>
        <ChipRow wrap>
          {ACCOUNT_DOMAINS.map((d) => (
            <Chip key={d} variant="filled" selected={d === config.domain} onClick={() => update({ domain: d, section: null })}>
              {strings.domainShort[d]}
            </Chip>
          ))}
        </ChipRow>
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
      </Step>

      <Step number={2} title={strings.quizStepHow}>
        <OptionCards
          value={config.mode}
          options={QUIZ_MODES}
          onChange={(mode) => update({ mode })}
          render={(mode) => (
            <>
              <strong>{strings.quizMode[mode]}</strong>
              <span>{strings.quizModeHint[mode]}</span>
              {sample && mode !== 'mixed' && (
                <em>{mode === 'name' ? strings.quizAskName(sample.account.number) : strings.quizAskNumber(sample.account.name[language])}</em>
              )}
            </>
          )}
        />
      </Step>

      <Step number={3} title={strings.quizStepLevel}>
        <OptionCards
          value={config.level}
          options={QUIZ_LEVELS}
          onChange={(level) => update({ level })}
          render={(level) => (
            <>
              <strong>
                <span className={styles.dots} aria-hidden="true">
                  {QUIZ_LEVELS.map((l, i) => (
                    <i key={l} data-on={i <= QUIZ_LEVELS.indexOf(level) || undefined} />
                  ))}
                </span>
                {strings.quizLevel[level][0]}
              </strong>
              <span>{strings.quizLevel[level][1]}</span>
            </>
          )}
        />
      </Step>

      <Step number={4} title={strings.quizSize}>
        <ChipRow wrap>
          {sizes.map((s) => (
            <Chip key={s} selected={s === size} onClick={() => update({ size: s })}>
              {s} <small className={styles.minutes}>{strings.quizMinutes(minutesFor(s))}</small>
            </Chip>
          ))}
        </ChipRow>
      </Step>

      <div className={styles.start}>
        <Button variant="filled" className={styles.startButton} disabled={tooFew} onClick={() => onStart(effective)}>
          {strings.quizStart}
          <Icon name="chevronRight" size={22} />
        </Button>
        <p className={styles.best}>
          {tooFew ? strings.quizTooFew : best && strings.quizBest(best.correct, best.total)}
        </p>
        <p className={styles.keys}>{strings.quizKeysHint}</p>
      </div>
    </div>
  )
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <section className={styles.step}>
      <h2>
        <span className={styles.stepNumber}>{number}</span>
        {title}
      </h2>
      <div className={styles.stepBody}>{children}</div>
    </section>
  )
}

interface OptionCardsProps<T extends string> {
  value: T
  options: readonly T[]
  onChange: (value: T) => void
  render: (option: T) => ReactNode
}

// Радиокнопки в виде карточек: у каждого варианта есть пояснение.
function OptionCards<T extends string>({ value, options, onChange, render }: OptionCardsProps<T>) {
  const name = useId()
  return (
    <div className={styles.cards} role="radiogroup">
      {options.map((option) => (
        <label key={option} className={styles.card}>
          <input type="radio" name={name} checked={option === value} onChange={() => onChange(option)} />
          {render(option)}
        </label>
      ))}
    </div>
  )
}
