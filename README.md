# Naqshai Hisobho — веб-версия

Справочник планов бухгалтерских счетов Республики Таджикистан на таджикском, русском и английском.
Веб-версия Android-приложения [Naqshai-Hisobho](https://github.com/Shukrulloh-D/Naqshai-Hisobho), данные те же.
Сверх приложения: лендинг (`/`), тест для студентов (`/quiz`), короткие ссылки `/account/10100`, работа без
интернета, управление с клавиатуры (список клавиш — `?`), экспорт плана в Excel и CSV (в настройках).

Next.js 16 (статический экспорт, сервер не нужен), React 19 с React Compiler, TypeScript, CSS Modules, Vitest.

## Команды

```sh
npm install
npm run dev          # http://localhost:3000
npm run build        # готовый сайт в out/, 2–3 минуты: ~10 000 страниц
npm run preview      # открыть out/ на http://localhost:4173
npm run lint
npm run typecheck
npm test
npm run sync-data        # скачать свежий accounts.json из репозитория Naqshai-Hisobho
npm run sync-data:local  # взять его из соседней папки ../naqshai-hisobho (или ANDROID_DIR=...)
```

## Структура

Feature-Sliced Design. Слой импортирует только слои ниже себя:
`app → widgets → features → entities → shared`.

```
app/                         маршруты Next.js; роль слоя pages — собирают страницу из виджетов
src/
  app/                       глобальные стили, layout с двумя панелями
  widgets/
    account-list/            левая панель: поиск, фильтры, список
    landing/                 главная: поиск, первые строки плана, четыре плана, вопрос теста, приложение
    account-details/         карточка счета, оглавление плана, выбор плана для короткой ссылки
    settings/                страница настроек
    welcome/                 выбор языка при первом визите
    journal-entries/         страница типовых проводок
    quiz/                    страница теста: загрузка справочника, переходы между экранами
  features/
    account-filter/          поиск, выбор плана, разделы, «только избранное»
    install-app/             service worker и установка на устройство
    shortcuts/               окно со списком клавиш
    toggle-favorite/
    share-account/           ссылка, копировать, поделиться
    export-plan/             экспорт в .xlsx / .csv: план, все планы (лист на план), раздел или избранное
    change-preferences/      язык, тема, размер шрифта
    quiz/                    тренировка, экзамен и карточки; генерация вопросов, ход теста, рекорды и память ответов в localStorage
  entities/
    account/                 модель, дерево счетов, поиск (порт AccountCatalog.kt), строка списка
    journal-entry/           типовые проводки: данные, поиск
    preferences/             настройки в localStorage
  shared/
    config/  i18n/  lib/  ui/
```

У каждого слайса публичный API — `index.ts`. Серверный код счетов (чтение файла при сборке) —
отдельно в `entities/account/server.ts`, клиентские хуки — в `shared/lib/react`.

## Как это работает

- Адреса идут от общего к частному: `/accounts/` → `/accounts/{план}/` → `/accounts/{план}/{номер}/`.
- Страницы счетов создаются при сборке, данные карточки уже в HTML,
  плюс title, description, canonical, Open Graph и schema.org `DefinedTerm`; все они в `sitemap.xml`.
- `/account/{номер}/` — короткая ссылка: номер в одном плане — переход на счет, в нескольких — выбор плана.
  Старые адреса `/account/{номер}/{план}/` перенаправляет `vercel.json`.
- Левая панель загружает `public/data/accounts.json` в браузере один раз; поиск идет по нему.
- Внутри справочника `CatalogLink` меняет только адрес (`history.pushState`), а карточку рисует `CatalogLayout`
  из уже загруженных данных: переход мгновенный и не требует сети.
- Офлайн: после `next build` скрипт `scripts/build-sw.mjs` собирает `out/sw.js` из `scripts/sw-template.js`.
  Он хранит основные страницы, файлы сборки и `accounts.json` (около 5 МБ). Счета без своей копии открывает
  сохраненная `/accounts/`. В `npm run dev` service worker выключен, проверять через `build` и `preview`.
- Настройки, избранное и недавние — в `localStorage`. Скрипт в `<head>` применяет тему и размер шрифта
  до первой отрисовки.

## Данные

Единственный источник — `app/src/main/assets/accounts.json` в репозитории
[Naqshai-Hisobho](https://github.com/Shukrulloh-D/Naqshai-Hisobho). Здесь данные не хранятся
(`public/data/` в `.gitignore`): `npm run dev` и `npm run build` скачивают файл, если его нет,
а сборка на Vercel и в CI всегда берет свежую версию.

Чтобы проверить на сайте еще не запушенные правки данных — `npm run sync-data:local`.

## TypeScript 6 и 7

`typescript` 6 нужен ESLint и `next build`: typescript-eslint работает через JS API компилятора, которого
в TS 7 пока нет. `npm run typecheck` использует TS 7 (`typescript7`, компилятор на Go) — он быстрее.
Когда typescript-eslint поддержит TS 7, останется одна версия.

## Публикация

Сайт публикует Vercel. `.github/workflows/ci.yml` на каждый push проверяет lint, типы, тесты и сборку.
После изменения данных в Android-репозитории сайт нужно пересобрать (Redeploy в Vercel).

### Проводки

`src/entities/journal-entry/entries.json` — типовые проводки предприятий (`/entries/`). Их нет в Android-репозитории:
файл хранится здесь. Источник — методические указания к распоряжению Минфина №41, PDF лежит в Android-репозитории
(`tools/source/moliya/f512`, в `page` номера его страниц).

- Берутся только проводки, где таджикский и русский тексты называют одни и те же счета. При расхождении строка не
  добавляется: например, арендная плата (11840 — 66070 или 66020) и проценты по финансовой аренде.
- Описания сокращены, английский — наш перевод.
- «Счета учета денежных средств» записаны как 10100 и 10200: так их расшифровывает сам документ (с. 136).
- Нет удержаний из зарплаты (документ не называет счет дебета) и износа (указания противоречат плану счетов).
