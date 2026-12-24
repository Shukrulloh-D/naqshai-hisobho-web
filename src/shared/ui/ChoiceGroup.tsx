'use client'

import { Chip, ChipRow } from './Chip'
import styles from './ChoiceGroup.module.css'

interface ChoiceGroupProps<T extends string> {
  title: string
  value: T
  options: readonly T[]
  labelOf: (option: T) => string
  onChange: (value: T) => void
}

// Одна настройка — одна строка; при крупном шрифте чипы переносятся.
export function ChoiceGroup<T extends string>({ title, value, options, labelOf, onChange }: ChoiceGroupProps<T>) {
  return (
    <section>
      <h2 className={styles.title}>{title}</h2>
      <ChipRow label={title} wrap>
        {options.map((option) => (
          <Chip key={option} selected={option === value} onClick={() => onChange(option)}>
            {labelOf(option)}
          </Chip>
        ))}
      </ChipRow>
    </section>
  )
}
