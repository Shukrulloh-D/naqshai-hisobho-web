# Naqshai Hisobho — веб-версия

Справочник планов бухгалтерских счетов Республики Таджикистан на таджикском, русском и английском.
Веб-версия Android-приложения [Naqshai-Hisobho](https://github.com/Shukrulloh-D/Naqshai-Hisobho):
те же данные, поиск, избранное, недавние, темы и размер шрифта.

Стек: Next.js 16 (App Router, статический экспорт), React 19 + React Compiler, TypeScript, CSS Modules,
Vitest. Архитектура — Feature-Sliced Design. Сервер не нужен: `npm run build` дает папку `out/` с готовым сайтом.

## Команды

```sh
npm install
npm run dev          # http://localhost:3000
npm run build        # статический сайт в out/ (~5000 страниц счетов, ~1 мин)
npm run preview      # посмотреть собранный сайт: http://localhost:4173
npm run lint
npm run typecheck
npm test             # unit-тесты каталога и настроек
npm run sync-data    # обновить данные из Android-проекта (~/fehrist или FEHRIST_DIR=...)
```

## Данные

`public/data/accounts.json` — копия `app/src/main/assets/accounts.json` из Android-проекта.
Сами данные правятся только там (скрипты `tools/`, проверка `DataQualityTest`), сюда — через `npm run sync-data`.
Формат и источники описаны в README Android-проекта.

## Как устроено

- Страница каждого счета (`/account/{план}/{номер}/`) генерируется при сборке: у нее свой адрес, заголовок
  и описание для поисковиков; номер-диапазон `10100–10930` в адресе пишется через дефис.
- Список слева загружает весь справочник в браузере один раз (`entities/account/model/catalog-store.ts`);
  поиск, иерархия и ранжирование — порт `AccountCatalog.kt` (`entities/account/model/catalog.ts`).
- Настройки, избранное и недавние хранятся в `localStorage` (`entities/preferences`).
  Скрипт в `<head>` ставит тему и размер шрифта до первой отрисовки, чтобы не было «мигания».
- На ширине от 900px — две панели (список + карточка), на телефоне — одна.

```
app/                      маршруты Next.js (тонкие: только связывают страницу с view)
src/app/                  провайдеры, глобальные стили
src/views/                страницы: каркас с двумя панелями, карточка, настройки
src/widgets/              список счетов, карточка счета, приветствие
src/features/             поиск, выбор плана, фильтры, избранное, поделиться, настройки
src/entities/account      модель, каталог, поиск, строка списка
src/entities/preferences  настройки пользователя
src/shared/               UI-кит, тексты на 3 языках (i18n), утилиты, конфиг
```

## Публикация

GitHub Pages: workflow `.github/workflows/deploy.yml` собирает сайт при push в `main`
(в репозитории: Settings → Pages → Source: GitHub Actions). Адрес — `https://<user>.github.io/naqshai-hisobho-web/`.
Для своего домена или Vercel/Netlify `BASE_PATH` не нужен.
