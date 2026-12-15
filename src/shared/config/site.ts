/** Название продукта — латиницей, одинаковое на всех языках (как в Android-приложении). */
export const APP_BRAND = 'Naqshai Hisobho'

export const APP_VERSION = '0.1.0'

export const TELEGRAM_URL = 'https://t.me/fehristihisobho'

/** Префикс путей, если сайт лежит не в корне домена (GitHub Pages). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Файл с данными справочника в `public/`. */
export const DATA_URL = `${BASE_PATH}/data/accounts.json`
