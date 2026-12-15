// Серверный вход сущности (страницы, генерация при сборке). Без хуков и клиентского кода.
export { readCatalog } from './api/read-catalog'
export { numberToSlug } from './lib/slug'
export { toDetailData, type AccountDetailData } from './model/detail'
