'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { loadCatalog, rootOf, sectionLabel, useCatalog, type Catalog, type Entry } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS, type AccountDomain } from '@/shared/config'
import { downloadBlob, toCsv, toXlsx, type Sheet } from '@/shared/lib'
import { Button, Card, Chip, ChipRow, Icon, Spinner } from '@/shared/ui'
import { columnWidths, planTable } from '../model/plan-table'
import styles from './ExportPlan.module.css'

const FORMATS = ['xlsx', 'csv'] as const
type Format = (typeof FORMATS)[number]
const FORMAT_NAME: Record<Format, string> = { xlsx: 'Excel (.xlsx)', csv: 'CSV' }

type Plan = AccountDomain | 'all'
// whole — весь план, favorites — только избранное, иначе ключ раздела.
type Scope = 'whole' | 'favorites' | (string & {})

export function ExportPlan() {
  const { strings, language } = useStrings()
  const { domain: listDomain, favorites } = usePreferences()
  const { status, catalog } = useCatalog()
  const [plan, setPlan] = useState<Plan>(listDomain)
  const [scope, setScope] = useState<Scope>('whole')
  const [format, setFormat] = useState<Format>('xlsx')
  const [withDescriptions, setWithDescriptions] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    loadCatalog()
  }, [])

  if (!catalog) {
    return (
      <Card title={strings.exportTitle}>
        {status === 'error' ? <p className={styles.error}>{strings.loadError}</p> : <Spinner label={strings.loading} />}
      </Card>
    )
  }

  const domains = plan === 'all' ? catalog.domains : [plan]
  const favoriteKeys = new Set(favorites)
  const sections = plan === 'all' ? [] : catalog.sections(plan)
  const activeScope = scope === 'whole' || scope === 'favorites' || sections.some((s) => s.account.key === scope) ? scope : 'whole'
  const entriesOf = (domain: AccountDomain) => selectEntries(catalog, domain, activeScope, favoriteKeys)
  const rows = domains.reduce((sum, d) => sum + entriesOf(d).length, 0)

  async function download() {
    setBusy(true)
    try {
      const options = { withDescriptions }
      const name = `naqshai-hisobho-${plan}${activeScope === 'favorites' ? '-favorites' : ''}`
      if (format === 'csv') {
        const entries = domains.flatMap(entriesOf)
        downloadBlob(toCsv(planTable(entries, strings, { ...options, withPlan: plan === 'all' })), `${name}.csv`)
      } else {
        // Excel: каждый план — отдельный лист.
        const sheets: Sheet[] = domains
          .map((d) => ({ name: strings.domainShort[d], table: planTable(entriesOf(d), strings, options), widths: columnWidths() }))
          .filter((sheet) => sheet.table.length > 1)
        downloadBlob(await toXlsx(sheets), `${name}.xlsx`)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title={strings.exportTitle}>
      <div className={styles.form} id="export">
        <p className={styles.text}>{strings.exportText}</p>

        <Group title={strings.exportPlan}>
          <ChipRow wrap>
            {ACCOUNT_DOMAINS.map((d) => (
              <Chip key={d} variant="filled" selected={d === plan} onClick={() => setPlan(d)}>
                {strings.domainShort[d]}
              </Chip>
            ))}
            <Chip variant="filled" selected={plan === 'all'} onClick={() => setPlan('all')}>
              {strings.exportAllPlans}
            </Chip>
          </ChipRow>
        </Group>

        <Group title={strings.exportScope}>
          <ChipRow wrap>
            <Chip selected={activeScope === 'whole'} onClick={() => setScope('whole')}>
              {strings.exportWholePlan}
            </Chip>
            <Chip selected={activeScope === 'favorites'} onClick={() => setScope('favorites')}>
              <Icon name="star" size={16} /> {strings.exportFavorites(countFavorites(catalog, domains, favoriteKeys))}
            </Chip>
            {sections.map(({ account }) => (
              <Chip
                key={account.key}
                selected={activeScope === account.key}
                title={`${account.number} · ${account.name[language]}`}
                onClick={() => setScope(account.key)}
              >
                {sectionLabel(account.name[language])}
              </Chip>
            ))}
          </ChipRow>
        </Group>

        <Group title={strings.exportFormat}>
          <ChipRow wrap>
            {FORMATS.map((f) => (
              <Chip key={f} selected={f === format} onClick={() => setFormat(f)}>
                {FORMAT_NAME[f]}
              </Chip>
            ))}
          </ChipRow>
          <label className={styles.check}>
            <input type="checkbox" checked={withDescriptions} onChange={(e) => setWithDescriptions(e.target.checked)} />
            {strings.exportWithDescriptions}
          </label>
        </Group>

        <div className={styles.footer}>
          <Button variant="filled" onClick={download} disabled={busy || rows === 0}>
            <Icon name="download" size={20} />
            {strings.exportDownload}
          </Button>
          <span className={styles.rows}>{rows === 0 ? strings.exportEmpty : strings.exportRows(rows)}</span>
        </div>
      </div>
    </Card>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.group}>
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function selectEntries(catalog: Catalog, domain: AccountDomain, scope: Scope, favorites: Set<string>): Entry[] {
  const entries = catalog.entries(domain)
  if (scope === 'whole') return entries
  if (scope === 'favorites') return entries.filter((e) => favorites.has(e.account.key))
  return entries.filter((e) => rootOf(e).account.key === scope)
}

function countFavorites(catalog: Catalog, domains: AccountDomain[], favorites: Set<string>) {
  return domains.reduce((sum, d) => sum + catalog.entries(d).filter((e) => favorites.has(e.account.key)).length, 0)
}

