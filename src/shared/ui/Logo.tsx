import styles from './Logo.module.css'

/** Логотип приложения: тот же рисунок, что у иконки Android (ic_launcher_foreground). */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg className={styles.logo} width={size} height={size} viewBox="18 18 72 72" aria-hidden="true">
      <rect x="18" y="18" width="72" height="72" rx="18" fill="var(--brand-green)" />
      <path
        d="M36 33h12a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H36a5 5 0 0 1-5-5V38a5 5 0 0 1 5-5z"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
      />
      <path d="m36.5 44.5 4 4 7.5-8" fill="none" stroke="#F2C14E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 39h17M60 49h17M33 64h44M33 74h44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
