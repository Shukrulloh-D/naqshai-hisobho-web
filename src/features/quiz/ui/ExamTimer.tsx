'use client'

import { useEffect, useEffectEvent, useState } from 'react'
import { Icon } from '@/shared/ui'
import styles from './ExamTimer.module.css'

// Оставшееся время экзамена. Считаем от срока, а не по тикам: в фоне браузер замедляет таймеры.
export function ExamTimer({ deadline, onEnd }: { deadline: number; onEnd: () => void }) {
  const [now, setNow] = useState(() => Date.now())
  const end = useEffectEvent(onEnd)
  const left = Math.max(0, Math.ceil((deadline - now) / 1000))

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (left === 0) end()
  }, [left])

  return (
    <span className={styles.timer} data-low={left <= 60 || undefined} role="timer">
      <Icon name="timer" size={18} />
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
    </span>
  )
}
