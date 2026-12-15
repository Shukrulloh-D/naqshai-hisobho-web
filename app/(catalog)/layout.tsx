import type { ReactNode } from 'react'
import { CatalogLayout } from '@/views/catalog-layout'

export default function Layout({ children }: { children: ReactNode }) {
  return <CatalogLayout>{children}</CatalogLayout>
}
