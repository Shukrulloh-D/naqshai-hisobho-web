export { accountHref, accountKey, numberToSlug } from './lib/slug'
export {
  descriptionOf,
  resolveDescription,
  sectionLabel,
  shareText,
  type Describable,
  type ResolvedDescription,
} from './lib/description'
export { Catalog, ancestorsOf, rootOf } from './model/catalog'
export { loadCatalog, useCatalog, type CatalogState } from './model/catalog-store'
export { toDetailData, type AccountDetailData, type AccountLink } from './model/detail'
export type { Account, AccountRecord, Entry } from './model/types'
export { AccountRow } from './ui/AccountRow'
