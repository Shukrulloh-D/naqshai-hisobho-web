'use client'

import { useId } from 'react'
import styles from './ChoiceGroup.module.css'

interface ChoiceGroupProps<T extends string> {
  title: string
  value: T
  options: readonly T[]
  labelOf: (option: T) => string
  onChange: (value: T) => void
}

/** Группа радиокнопок в карточке (язык, тема, размер шрифта). */
export function ChoiceGroup<T extends string>({ title, value, options, labelOf, onChange }: ChoiceGroupProps<T>) {
  const name = useId()
  return (
    <fieldset className={styles.group}>
      <legend className={styles.title}>{title}</legend>
      <div className={styles.card}>
        {options.map((option) => (
          <label key={option} className={styles.choice}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={option === value}
              onChange={() => onChange(option)}
            />
            <span>{labelOf(option)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
