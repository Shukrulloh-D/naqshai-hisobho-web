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

// Одна настройка — одна строка: название слева, варианты справа. Настоящие radio, поэтому стрелки работают сами.
export function ChoiceGroup<T extends string>({ title, value, options, labelOf, onChange }: ChoiceGroupProps<T>) {
  const name = useId()
  return (
    <div className={styles.row} role="radiogroup" aria-labelledby={`${name}-title`}>
      <span id={`${name}-title`}>{title}</span>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option}>
            <input type="radio" name={name} checked={option === value} onChange={() => onChange(option)} />
            {labelOf(option)}
          </label>
        ))}
      </div>
    </div>
  )
}
