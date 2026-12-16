'use client'

import { useState } from 'react'
import { loadCatalog, useCatalog } from '@/entities/account'
import { usePreferences, useStrings } from '@/entities/preferences'
import { ACCOUNT_DOMAINS } from '@/shared/config'
import { downloadBlob, toCsv, toXlsx } from '@/shared/lib'
import { Button, Card, Chip, ChipRow, Icon } from '@/shared/ui'
import { COLUMN_WIDTHS, planTable } from '../model/plan-table'
import styles from './ExportPlan.module.css'

const FORMATS = ['xlsx', 'csv'] as const
type Format = (typeof FORMATS)[number]
const FORMAT_NAME: Record<Format, string> = { xlsx: 'Excel (.xlsx)', csv: 'CSV' }

export function ExportPlan() {
  const { strings } = useStrings()
  const { domain: listDomain } = usePreferences()
  const [domain, setDomain] = useState(listDomain)
  const [format, setFormat] = useState<Format>('xlsx')
  const [withDescriptions, setWithDescriptions] = useState(false)
  const [busy, setBusy] = useState(false)
  const { status } = useCatalog()

  async function download() {
    setBusy(true)
    try {
      const catalog = await loadCatalog()
      if (!catalog) return
      const table = planTable(catalog, domain, strings, withDescriptions)
      const blob = format === 'csv' ? toCsv(table) : await toXlsx(table, strings.domainShort[domain], COLUMN_WIDTHS)
      downloadBlob(blob, `naqshai-hisobho-${domain}.${format}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title={strings.exportTitle}>
      <div className={styles.form} id="export">
        <p className={styles.text}>{strings.exportText}</p>
        <ChipRow>
          {ACCOUNT_DOMAINS.map((d) => (
            <Chip key={d} variant="filled" selected={d === domain} onClick={() => setDomain(d)}>
              {strings.domainShort[d]}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow>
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
        <Button variant="filled" onClick={download} disabled={busy || status === 'loading'}>
          <Icon name="download" size={20} />
          {strings.exportDownload}
        </Button>
        {status === 'error' && <p className={styles.error}>{strings.loadError}</p>}
      </div>
    </Card>
  )
}
