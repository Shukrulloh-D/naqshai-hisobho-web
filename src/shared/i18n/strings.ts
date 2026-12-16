import type { AccountDomain, QuizLevel, QuizMode, TextSize, ThemeMode } from '@/shared/config'
import type { Language } from './languages'

// Тексты перенесены из Android-версии (ui/Strings.kt).
export interface Strings {
  appTitle: string
  searchHint: string
  clearSearch: string
  settings: string
  back: string
  favorites: string
  addToFavorites: string
  removeFromFavorites: string
  noFavorites: string
  nothingFound: string
  foundCount: (n: number) => string
  accountsCount: (n: number) => string
  domainShort: Record<AccountDomain, string>
  domainFull: Record<AccountDomain, string>
  chart: string
  groupDescription: (number: string) => string
  chooseAccount: string
  officialTextInRussian: string
  account: string
  description: string
  noDescription: string
  subaccounts: string
  inOtherLanguages: string
  copy: string
  copied: string
  share: string
  notFound: string
  toList: string
  loading: string
  loadError: string
  retry: string
  scrollToTop: string
  language: string
  theme: string
  themeName: Record<ThemeMode, string>
  textSize: string
  textSizeName: Record<TextSize, string>
  about: string
  aboutText: string
  legalBasisTitle: string
  legalBasis: Record<AccountDomain, string>
  dataSource: string
  feedbackHint: string
  feedbackButton: string
  version: (v: string) => string
  disclaimer: string
  welcomeTitle: string
  welcomeText: string
  chooseLanguage: string
  allSections: string
  recent: string
  clear: string
  quiz: string
  quizTitle: string
  quizIntro: string
  quizSection: string
  quizModeTitle: string
  quizMode: Record<QuizMode, string>
  quizSize: string
  quizStart: string
  quizBest: (correct: number, total: number) => string
  quizTooFew: string
  quizAskName: (number: string) => string
  quizAskNumber: (name: string) => string
  quizProgress: (current: number, total: number) => string
  quizNext: string
  quizShowResult: string
  quizCorrect: string
  quizWrong: string
  quizQuit: string
  quizScore: (correct: number, total: number) => string
  quizNewBest: string
  quizPraise: [excellent: string, good: string, ok: string, low: string]
  quizMistakes: string
  quizNoMistakes: string
  quizYourAnswer: string
  quizRightAnswer: string
  quizAgain: string
  quizRetryMistakes: string
  quizSettings: string
  quizKeysHint: string
  quizStepWhat: string
  quizStepHow: string
  quizStepLevel: string
  quizModeHint: Record<QuizMode, string>
  quizLevel: Record<QuizLevel, [title: string, text: string]>
  quizMinutes: (n: number) => string
  quizAskNameLead: string
  quizAskNumberLead: string
  quizHintLabel: string
  quizGroup: string
  quizOpenAccount: string
  quizTime: string
  quizHintsUsed: (n: number) => string
  quizReview: string
  quizWithHint: string
  // ссылки
  copyLink: string
  shareEmail: string
  tips: string[]
  linkCopied: string
  numberInPlans: (number: string) => string
  searchShortcut: string
  // главная
  home: string
  catalog: string
  landingTitle: string
  landingLead: string
  openCatalog: string
  takeQuiz: string
  problemTitle: string
  problemText: string
  solutionText: string
  statsTitle: string
  statsTotal: (count: string) => string
  featuresTitle: string
  features: Record<'languages' | 'search' | 'quiz' | 'export' | 'offline' | 'free', [title: string, text: string]>
  playTitle: string
  playText: string
  playButton: string
  playHint: string
  // экспорт
  exportTitle: string
  exportText: string
  exportFormat: string
  exportWithDescriptions: string
  exportDownload: string
  exportHeaders: Record<'plan' | 'number' | 'parent' | 'level' | 'name' | 'description', string>
  exportPlan: string
  exportAllPlans: string
  exportScope: string
  exportWholePlan: string
  exportFavorites: (n: number) => string
  exportRows: (n: number) => string
  exportEmpty: string
}

const tj: Strings = {
  appTitle: 'Нақшаи ҳисобҳо',
  searchHint: 'Рақам ё ном, масалан 10101',
  clearSearch: 'Тоза кардан',
  settings: 'Танзимот',
  back: 'Бозгашт',
  favorites: 'Интихобшудаҳо',
  addToFavorites: 'Ба интихобшудаҳо илова кардан',
  removeFromFavorites: 'Аз интихобшудаҳо хориҷ кардан',
  noFavorites: 'Ҳоло ҳисоби интихобшуда нест. Барои илова кардан ситораро пахш кунед.',
  nothingFound: 'Ҳеҷ чиз ёфт нашуд',
  foundCount: (n) => `Ёфт шуд: ${n}`,
  accountsCount: (n) => `${n} ҳисоб`,
  domainShort: { credit: 'Қарзӣ', islamic: 'Исломӣ', business: 'Корхонаҳо', budget: 'Буҷетӣ' },
  domainFull: {
    credit: 'Нақшаи ҳисобҳои ташкилотҳои қарзӣ',
    islamic: 'Нақшаи ҳисобҳои ташкилотҳои қарзии исломӣ',
    business: 'Нақшаи ҳисобҳои субъектҳои хоҷагидорӣ (корхонаҳо)',
    budget: 'Нақшаи ҳисобҳои муассисаҳои буҷетӣ',
  },
  chart: 'Нақшаи ҳисобҳо',
  groupDescription: (n) => `Тавсифи гурӯҳи ${n}`,
  chooseAccount: 'Ҳисобро аз рӯйхат интихоб кунед',
  officialTextInRussian: 'Матни расмӣ ба забони русӣ',
  account: 'Ҳисоб',
  description: 'Тавсиф',
  noDescription: 'Барои ин ҳисоб тавсиф пешбинӣ нашудааст.',
  subaccounts: 'Ҳисобҳои дохилӣ',
  inOtherLanguages: 'Дар забонҳои дигар',
  copy: 'Нусха бардоштан',
  copied: 'Нусха бардошта шуд',
  share: 'Фиристодан',
  notFound: 'Ҳисоб ёфт нашуд',
  toList: 'Ба рӯйхат',
  loading: 'Боргирӣ…',
  loadError: 'Маълумот бор нашуд. Пайвасти интернетро санҷед.',
  retry: 'Аз нав кӯшиш кардан',
  scrollToTop: 'Ба боло',
  language: 'Забон',
  theme: 'Мавзӯъ',
  themeName: { system: 'Мувофиқи система', light: 'Равшан', dark: 'Торик' },
  textSize: 'Андозаи ҳарф',
  textSizeName: { normal: 'Муқаррарӣ', large: 'Калон', largest: 'Хеле калон' },
  about: 'Дар бораи барнома',
  aboutText:
    'Маълумотномаи нақшаҳои ҳисобҳои муҳосибии Ҷумҳурии Тоҷикистон бо се забон: тоҷикӣ, русӣ ва англисӣ.',
  legalBasisTitle: 'Асоси меъёрӣ',
  legalBasis: {
    credit:
      'Ташкилотҳои қарзӣ: Қоидаҳои баҳисобгирии муҳосибӣ дар ташкилотҳои қарзии Ҷумҳурии Тоҷикистон, ки бо қарори Раёсати Бонки миллии Тоҷикистон аз 30.06.2010, №181 тасдиқ шуда, дар Вазорати адлияи Ҷумҳурии Тоҷикистон 01.09.2010 таҳти №587 ба қайд гирифта шудаанд. Бо тағйиру иловаҳо: №53 аз 31.03.2011 (№587а аз 31.05.2011), №36 аз 10.02.2012 (№587б аз 14.02.2012), №149 аз 08.11.2017 (№587в аз 11.12.2017).',
    islamic:
      'Ташкилотҳои қарзии исломӣ: Феҳрасти ҳисобҳои тавозунӣ барои ташкилотҳои қарзии исломӣ, ки бо қарори Раёсати Бонки миллии Тоҷикистон аз 12.04.2018, №45 тасдиқ ва дар Вазорати адлия 18.05.2018 таҳти №930 ба қайд гирифта шудааст (танҳо номҳо).',
    business:
      'Корхонаҳо: Нақшаи ҳисобҳои баҳисобгирии муҳосибии фаъолияти молиявӣ-хоҷагии субъектҳои хоҷагидорӣ, фармоиши Вазорати молияи Ҷумҳурии Тоҷикистон аз 27.05.2011, №41 (moliya.tj).',
    budget:
      'Муассисаҳои буҷетӣ: Нақшаи ягонаи ҳисобҳои баҳисобгирии муҳосибӣ дар ташкилоту муассисаҳои буҷетӣ ва хазинадорӣ, фармоиши Вазири молия аз 26.01.2015, №173 (moliya.tj; танҳо номҳо).',
  },
  dataSource:
    'Манбаъ: санадҳои расмии Бонки миллии Тоҷикистон (nbt.tj) ва Вазорати молияи Ҷумҳурии Тоҷикистон (moliya.tj).',
  feedbackHint: 'Агар хато ёбед ё пешниҳод дошта бошед, ба мо нависед.',
  feedbackButton: 'Навиштан дар Telegram',
  version: (v) => `Версия ${v}`,
  disclaimer:
    'Барнома хусусияти маълумотӣ дорад. Барои истифодаи расмӣ ба матни амалкунандаи санадҳои меъёрӣ муроҷиат намоед.',
  welcomeTitle: 'Хуш омадед!',
  welcomeText: 'Нақшаи ҳисобҳои муҳосибии Ҷумҳурии Тоҷикистон бо се забон.',
  chooseLanguage: 'Забонро интихоб кунед',
  allSections: 'Ҳама',
  recent: 'Охирин дидашуда',
  clear: 'Тоза кардан',
  quiz: 'Тест',
  quizTitle: 'Санҷиши дониш',
  quizIntro:
    'Санҷед, ки ҳисобҳоро чӣ қадар медонед: ба ҳар савол чор ҷавоб, дурусташ — як. Аз сатҳи осон сар кунед.',
  quizSection: 'Бахш',
  quizModeTitle: 'Саволҳо',
  quizMode: { mixed: 'Омехта', name: 'Рақам → ном', number: 'Ном → рақам' },
  quizSize: 'Шумораи саволҳо',
  quizStart: 'Оғоз',
  quizBest: (c, n) => `Беҳтарин натиҷа: ${c} аз ${n}`,
  quizTooFew: 'Дар ин бахш барои тест ҳисобҳо кам аст.',
  quizAskName: (n) => `Ҳисоби ${n} чӣ ном дорад?`,
  quizAskNumber: (name) => `Рақами ҳисоби «${name}» кадом аст?`,
  quizProgress: (i, n) => `Савол ${i} аз ${n}`,
  quizNext: 'Саволи навбатӣ',
  quizShowResult: 'Натиҷа',
  quizCorrect: 'Дуруст!',
  quizWrong: 'Нодуруст',
  quizQuit: 'Баромадан',
  quizScore: (c, n) => `${c} аз ${n}`,
  quizNewBest: 'Натиҷаи нави беҳтарин!',
  quizPraise: ['Аъло!', 'Хуб!', 'Бад нест, боз машқ кунед.', 'Боз кӯшиш кунед.'],
  quizMistakes: 'Таҳлили хатоҳо',
  quizNoMistakes: 'Ҳамаи ҷавобҳо дуруст!',
  quizYourAnswer: 'Ҷавоби шумо',
  quizRightAnswer: 'Ҷавоби дуруст',
  quizAgain: 'Боз як бор',
  quizRetryMistakes: 'Хатоҳоро такрор кардан',
  quizSettings: 'Танзимоти тест',
  quizKeysHint: 'Клавишҳо: 1–4 — ҷавоб, Enter — минбаъд',
  quizStepWhat: 'Чиро меомӯзем',
  quizStepHow: 'Савол чӣ гуна бошад',
  quizStepLevel: 'Сатҳи душворӣ',
  quizModeHint: {
    mixed: 'Ҳар ду намуди савол',
    name: 'Рақамро мебинед — номро интихоб мекунед',
    number: 'Номро мебинед — рақамро интихоб мекунед',
  },
  quizLevel: {
    easy: ['Осон', 'Ҷавобҳои нодуруст ба дуруст тамоман монанд нестанд'],
    normal: ['Миёна', 'Ҳамаи ҷавобҳо аз як бахши нақша'],
    hard: ['Душвор', 'Ҳисобҳои монанд аз як гурӯҳ — барои имтиҳон'],
  },
  quizMinutes: (n) => `≈ ${n} дақ.`,
  quizAskNameLead: 'Ин ҳисоб чӣ ном дорад?',
  quizAskNumberLead: 'Рақами ин ҳисоб кадом аст?',
  quizHintLabel: 'Ёрӣ: ду ҷавоби нодурустро хориҷ кардан',
  quizGroup: 'Дохили гурӯҳи',
  quizOpenAccount: 'Кушодани ҳисоб',
  quizTime: 'Вақт',
  quizHintsUsed: (n) => `Ёриҳо: ${n}`,
  quizReview: 'Таҳлили саволҳо',
  quizWithHint: 'бо ёрӣ',
  copyLink: 'Нусхаи истинод',
  shareEmail: 'Почтаи электронӣ',
  tips: [
    'Барои ҷустуҷӯ / ё Ctrl+K -ро пахш кунед',
    '★ — ҳисобро ба интихобшуда илова кунед',
    'Истиноди ҳисобро нусха бардоред ва фиристед',
  ],
  linkCopied: 'Истинод нусха бардошта шуд',
  numberInPlans: (n) => `Ҳисоби ${n} дар якчанд нақша ҳаст`,
  searchShortcut: 'Ҷустуҷӯ: / ё Ctrl+K',
  home: 'Саҳифаи асосӣ',
  catalog: 'Маълумотнома',
  landingTitle: 'Нақшаи ҳисобҳои Тоҷикистон — дар як ҷо',
  landingLead: 'Чор нақшаи расмии ҳисобҳо бо забонҳои тоҷикӣ, русӣ ва англисӣ. Ҷустуҷӯ аз рӯи рақам ва ном дар як сония.',
  openCatalog: 'Кушодани маълумотнома',
  takeQuiz: 'Супоридани тест',
  problemTitle: 'Барои чӣ лозим аст',
  problemText:
    'Нақшаҳои ҳисобҳо дар қарорҳо ва фармоишҳои гуногун, дар PDF ва сомонаҳои алоҳида нашр шудаанд, аксар вақт танҳо бо як забон. Барои ёфтани рақами ҳисоб ва фаҳмидани он ки дар он чӣ ба ҳисоб гирифта мешавад, садҳо саҳифаро варақ задан лозим меояд.',
  solutionText:
    'Naqshai Hisobho онҳоро дар як маълумотнома ҷамъ овардааст: номҳо бо се забон, тавсифҳо аз ҳуҷҷатҳои расмӣ, сохтор аз бахш то зерҳисоб.',
  statsTitle: 'Дар дохил чӣ ҳаст',
  statsTotal: (n) => `Ҳамагӣ ${n} ҳисоб`,
  featuresTitle: 'Имкониятҳо',
  features: {
    languages: ['Се забон', 'Тоҷикӣ, русӣ ва англисӣ. Номи ҳисоб дарҳол бо ҳар се забон.'],
    search: ['Ҷустуҷӯи тез', 'Аз рӯи рақам, ном ва тавсиф. «хисоб» «ҳисоб»-ро меёбад.'],
    quiz: ['Тест барои донишҷӯён', 'Рақам ↔ ном, таҳлили хатоҳо ва беҳтарин натиҷаҳо.'],
    export: ['Содирот ба Excel', 'Нақшаро пурра ба Excel ё CSV зеркашӣ кунед.'],
    offline: ['Бе интернет', 'Барномаи Android бе интернет кор мекунад.'],
    free: ['Ройгон', 'Бе реклама ва бе бақайдгирӣ.'],
  },
  playTitle: 'Барнома барои Android',
  playText:
    'Бе интернет кор мекунад. Ҳоло дар Google Play санҷиши пӯшида гузаронида мешавад: истинодро кушоед, санҷишгар шавед ва барномаро насб кунед.',
  playButton: 'Google Play (санҷиш)',
  playHint: 'Ҳамроҳ шуда натавонистед? Ба мо дар Telegram нависед.',
  exportTitle: 'Содироти нақша',
  exportText: 'Нақшаи ҳисобҳоро зеркашӣ кунед, то дар Excel ё Google Sheets бо он кор кунед.',
  exportFormat: 'Формат',
  exportWithDescriptions: 'Бо тавсифҳо',
  exportDownload: 'Зеркашӣ',
  exportHeaders: { plan: 'Нақша', number: 'Рақам', parent: 'Ҳисоби болоӣ', level: 'Сатҳ', name: 'Ном', description: 'Тавсиф' },
  exportPlan: 'Нақша',
  exportAllPlans: 'Ҳамаи нақшаҳо',
  exportScope: 'Чиро зеркашӣ кардан',
  exportWholePlan: 'Тамоми нақша',
  exportFavorites: (n) => `Интихобшуда (${n})`,
  exportRows: (n) => `Сатрҳо дар файл: ${n}`,
  exportEmpty: 'Дар интихобшуда ҳоло ҳисоб нест — дар рӯйхат ★ -ро пахш кунед.',
}

const ru: Strings = {
  appTitle: 'План счетов',
  searchHint: 'Номер или название, напр. 10101',
  clearSearch: 'Очистить',
  settings: 'Настройки',
  back: 'Назад',
  favorites: 'Избранное',
  addToFavorites: 'Добавить в избранное',
  removeFromFavorites: 'Удалить из избранного',
  noFavorites: 'В избранном пока ничего нет. Нажмите на звёздочку, чтобы добавить счёт.',
  nothingFound: 'Ничего не найдено',
  foundCount: (n) => `Найдено: ${n}`,
  accountsCount: (n) => `Счетов: ${n}`,
  domainShort: { credit: 'Кредитные', islamic: 'Исламские', business: 'Предприятия', budget: 'Бюджетные' },
  domainFull: {
    credit: 'План счетов кредитных организаций',
    islamic: 'План счетов исламских кредитных организаций',
    business: 'План счетов хозяйствующих субъектов (предприятий)',
    budget: 'План счетов бюджетных учреждений',
  },
  chart: 'План счетов',
  groupDescription: (n) => `Описание группы ${n}`,
  chooseAccount: 'Выберите счет в списке',
  officialTextInRussian: 'Официальный текст на русском языке',
  account: 'Счёт',
  description: 'Описание',
  noDescription: 'Для этого счёта описание не предусмотрено.',
  subaccounts: 'Вложенные счета',
  inOtherLanguages: 'На других языках',
  copy: 'Копировать',
  copied: 'Скопировано',
  share: 'Поделиться',
  notFound: 'Счёт не найден',
  toList: 'К списку',
  loading: 'Загрузка…',
  loadError: 'Не удалось загрузить данные. Проверьте подключение к интернету.',
  retry: 'Повторить',
  scrollToTop: 'Наверх',
  language: 'Язык',
  theme: 'Тема',
  themeName: { system: 'Как в системе', light: 'Светлая', dark: 'Тёмная' },
  textSize: 'Размер шрифта',
  textSizeName: { normal: 'Обычный', large: 'Крупный', largest: 'Очень крупный' },
  about: 'О приложении',
  aboutText:
    'Справочник планов бухгалтерских счетов Республики Таджикистан на трёх языках: таджикском, русском и английском.',
  legalBasisTitle: 'Нормативная основа',
  legalBasis: {
    credit:
      'Кредитные организации: Правила ведения бухгалтерского учёта в кредитных организациях Республики Таджикистан, утверждённые постановлением Правления Национального банка Таджикистана от 30.06.2010 №181 и зарегистрированные в Министерстве юстиции Республики Таджикистан 01.09.2010 за №587. С изменениями и дополнениями: №53 от 31.03.2011 (№587а от 31.05.2011), №36 от 10.02.2012 (№587б от 14.02.2012), №149 от 08.11.2017 (№587в от 11.12.2017).',
    islamic:
      'Исламские кредитные организации: Реестр балансовых счетов для исламских кредитных организаций, утвержденный постановлением Правления Национального банка Таджикистана от 12.04.2018 №45 и зарегистрированный в Министерстве юстиции 18.05.2018 за №930 (только названия).',
    business:
      'Предприятия: План счетов бухгалтерского учета финансово-хозяйственной деятельности хозяйствующих субъектов, распоряжение Министерства финансов Республики Таджикистан от 27.05.2011 №41 (moliya.tj).',
    budget:
      'Бюджетные учреждения: Единый план счетов бухгалтерского учета в бюджетных организациях и казначействе, приказ Министра финансов от 26.01.2015 №173 (moliya.tj; только названия, официальный текст — на таджикском).',
  },
  dataSource:
    'Источник: официальные документы Национального банка Таджикистана (nbt.tj) и Министерства финансов Республики Таджикистан (moliya.tj).',
  feedbackHint: 'Нашли неточность или есть предложение? Напишите нам.',
  feedbackButton: 'Написать в Telegram',
  version: (v) => `Версия ${v}`,
  disclaimer:
    'Приложение носит справочный характер. Для официального использования сверяйтесь с действующей редакцией нормативных актов.',
  welcomeTitle: 'Добро пожаловать!',
  welcomeText: 'План бухгалтерских счетов Республики Таджикистан на трёх языках.',
  chooseLanguage: 'Выберите язык',
  allSections: 'Все',
  recent: 'Недавно просмотренные',
  clear: 'Очистить',
  quiz: 'Тест',
  quizTitle: 'Проверка знаний',
  quizIntro:
    'Проверьте, как вы знаете счета: на каждый вопрос четыре ответа, верный — один. Начните с лёгкого уровня.',
  quizSection: 'Раздел',
  quizModeTitle: 'Вопросы',
  quizMode: { mixed: 'Вперемешку', name: 'Номер → название', number: 'Название → номер' },
  quizSize: 'Количество вопросов',
  quizStart: 'Начать',
  quizBest: (c, n) => `Лучший результат: ${c} из ${n}`,
  quizTooFew: 'В этом разделе слишком мало счетов для теста.',
  quizAskName: (n) => `Как называется счёт ${n}?`,
  quizAskNumber: (name) => `Какой номер у счёта «${name}»?`,
  quizProgress: (i, n) => `Вопрос ${i} из ${n}`,
  quizNext: 'Дальше',
  quizShowResult: 'Результат',
  quizCorrect: 'Верно!',
  quizWrong: 'Неверно',
  quizQuit: 'Выйти',
  quizScore: (c, n) => `${c} из ${n}`,
  quizNewBest: 'Новый рекорд!',
  quizPraise: ['Отлично!', 'Хорошо!', 'Неплохо, потренируйтесь ещё.', 'Попробуйте ещё раз.'],
  quizMistakes: 'Разбор ошибок',
  quizNoMistakes: 'Ни одной ошибки!',
  quizYourAnswer: 'Ваш ответ',
  quizRightAnswer: 'Правильный ответ',
  quizAgain: 'Ещё раз',
  quizRetryMistakes: 'Повторить ошибки',
  quizSettings: 'Настройки теста',
  quizKeysHint: 'Клавиши: 1–4 — ответ, Enter — дальше',
  quizStepWhat: 'Что учим',
  quizStepHow: 'Как спрашивать',
  quizStepLevel: 'Сложность',
  quizModeHint: {
    mixed: 'Оба вида вопросов',
    name: 'Видите номер — выбираете название',
    number: 'Видите название — выбираете номер',
  },
  quizLevel: {
    easy: ['Лёгкий', 'Неверные ответы совсем не похожи на верный'],
    normal: ['Обычный', 'Все ответы из одного раздела плана'],
    hard: ['Сложный', 'Похожие счета из одной группы — как на экзамене'],
  },
  quizMinutes: (n) => `≈ ${n} мин`,
  quizAskNameLead: 'Как называется этот счёт?',
  quizAskNumberLead: 'Какой номер у этого счёта?',
  quizHintLabel: 'Подсказка: убрать два неверных ответа',
  quizGroup: 'Входит в группу',
  quizOpenAccount: 'Открыть счёт',
  quizTime: 'Время',
  quizHintsUsed: (n) => `Подсказок: ${n}`,
  quizReview: 'Разбор вопросов',
  quizWithHint: 'с подсказкой',
  copyLink: 'Скопировать ссылку',
  shareEmail: 'Почта',
  tips: [
    'Нажмите / или Ctrl+K, чтобы искать',
    '★ — добавить счёт в избранное',
    'Ссылку на счёт можно скопировать и отправить',
  ],
  linkCopied: 'Ссылка скопирована',
  numberInPlans: (n) => `Счёт ${n} есть в нескольких планах`,
  searchShortcut: 'Поиск: / или Ctrl+K',
  home: 'Главная',
  catalog: 'Справочник',
  landingTitle: 'План счетов Таджикистана — в одном месте',
  landingLead: 'Четыре официальных плана счетов на таджикском, русском и английском. Поиск по номеру и названию за секунду.',
  openCatalog: 'Открыть справочник',
  takeQuiz: 'Пройти тест',
  problemTitle: 'Зачем это нужно',
  problemText:
    'Планы счетов опубликованы в разных постановлениях и приказах, в PDF и на разных сайтах, часто только на одном языке. Чтобы найти номер счёта и понять, что на нём учитывается, приходится листать сотни страниц.',
  solutionText:
    'Naqshai Hisobho собрал их в одном справочнике: названия на трёх языках, описания из официальных документов, иерархия от раздела до субсчёта.',
  statsTitle: 'Что внутри',
  statsTotal: (n) => `Всего ${n} счетов`,
  featuresTitle: 'Возможности',
  features: {
    languages: ['Три языка', 'Таджикский, русский и английский. Название счёта сразу на всех трёх.'],
    search: ['Быстрый поиск', 'По номеру, названию и описанию. «хисоб» найдёт «ҳисоб».'],
    quiz: ['Тест для студентов', 'Номер ↔ название, разбор ошибок и лучшие результаты.'],
    export: ['Экспорт в Excel', 'Скачайте план целиком в Excel или CSV.'],
    offline: ['Офлайн', 'Приложение для Android работает без интернета.'],
    free: ['Бесплатно', 'Без рекламы и регистрации.'],
  },
  playTitle: 'Приложение для Android',
  playText:
    'Работает без интернета. Сейчас в Google Play идёт закрытое тестирование: откройте ссылку, станьте тестировщиком и установите приложение.',
  playButton: 'Google Play (тестирование)',
  playHint: 'Не получается присоединиться? Напишите нам в Telegram.',
  exportTitle: 'Экспорт плана',
  exportText: 'Скачайте план счетов, чтобы работать с ним в Excel или Google Таблицах.',
  exportFormat: 'Формат',
  exportWithDescriptions: 'С описаниями',
  exportDownload: 'Скачать',
  exportHeaders: { plan: 'План', number: 'Номер', parent: 'Родительский счёт', level: 'Уровень', name: 'Название', description: 'Описание' },
  exportPlan: 'План',
  exportAllPlans: 'Все планы',
  exportScope: 'Что выгрузить',
  exportWholePlan: 'Весь план',
  exportFavorites: (n) => `Избранное (${n})`,
  exportRows: (n) => `Строк в файле: ${n}`,
  exportEmpty: 'В избранном пока нет счетов — нажмите ★ в списке.',
}

const en: Strings = {
  appTitle: 'Chart of Accounts',
  searchHint: 'Number or name, e.g. 10101',
  clearSearch: 'Clear',
  settings: 'Settings',
  back: 'Back',
  favorites: 'Favorites',
  addToFavorites: 'Add to favorites',
  removeFromFavorites: 'Remove from favorites',
  noFavorites: 'No favorites yet. Click the star to add an account.',
  nothingFound: 'Nothing found',
  foundCount: (n) => `Found: ${n}`,
  accountsCount: (n) => `${n} accounts`,
  domainShort: { credit: 'Banks', islamic: 'Islamic', business: 'Business', budget: 'Budget' },
  domainFull: {
    credit: 'Chart of accounts for credit institutions',
    islamic: 'Chart of accounts for Islamic credit institutions',
    business: 'Chart of accounts for business entities',
    budget: 'Chart of accounts for budget institutions',
  },
  chart: 'Chart of accounts',
  groupDescription: (n) => `Description of group ${n}`,
  chooseAccount: 'Choose an account from the list',
  officialTextInRussian: 'No official English text – the official Russian text is shown.',
  account: 'Account',
  description: 'Description',
  noDescription: 'No description is provided for this account.',
  subaccounts: 'Sub-accounts',
  inOtherLanguages: 'In other languages',
  copy: 'Copy',
  copied: 'Copied',
  share: 'Share',
  notFound: 'Account not found',
  toList: 'To the list',
  loading: 'Loading…',
  loadError: 'Could not load the data. Check your internet connection.',
  retry: 'Retry',
  scrollToTop: 'Back to top',
  language: 'Language',
  theme: 'Theme',
  themeName: { system: 'System default', light: 'Light', dark: 'Dark' },
  textSize: 'Text size',
  textSizeName: { normal: 'Normal', large: 'Large', largest: 'Extra large' },
  about: 'About',
  aboutText:
    'A reference of the accounting charts of accounts of the Republic of Tajikistan in three languages: Tajik, Russian and English.',
  legalBasisTitle: 'Legal basis',
  legalBasis: {
    credit:
      'Credit institutions: Accounting Rules for Credit Institutions of the Republic of Tajikistan, approved by Resolution No. 181 of the Board of the National Bank of Tajikistan of 30 June 2010 and registered with the Ministry of Justice of the Republic of Tajikistan on 1 September 2010 under No. 587. As amended: No. 53 of 31 March 2011 (No. 587a of 31 May 2011), No. 36 of 10 February 2012 (No. 587b of 14 February 2012), No. 149 of 8 November 2017 (No. 587v of 11 December 2017).',
    islamic:
      'Islamic credit institutions: Register of balance sheet accounts for Islamic credit institutions, approved by Resolution No. 45 of the Board of the National Bank of Tajikistan of 12 April 2018 and registered with the Ministry of Justice on 18 May 2018 under No. 930 (names only).',
    business:
      'Business entities: Chart of accounts for financial and economic activities of business entities, Order No. 41 of the Ministry of Finance of the Republic of Tajikistan of 27 May 2011 (moliya.tj). English names are translations.',
    budget:
      'Budget institutions: Unified chart of accounts for budget organizations and the Treasury, Order No. 173 of the Minister of Finance of 26 January 2015 (moliya.tj; names only, the official text is in Tajik).',
  },
  dataSource:
    'Source: official documents of the National Bank of Tajikistan (nbt.tj) and the Ministry of Finance of the Republic of Tajikistan (moliya.tj). English texts are translations.',
  feedbackHint: 'Found a mistake or have a suggestion? Let us know.',
  feedbackButton: 'Message us on Telegram',
  version: (v) => `Version ${v}`,
  disclaimer: 'This site is for reference only. For official use, consult the current version of the regulations.',
  welcomeTitle: 'Welcome!',
  welcomeText: 'The accounting charts of accounts of the Republic of Tajikistan in three languages.',
  chooseLanguage: 'Choose your language',
  allSections: 'All',
  recent: 'Recently viewed',
  clear: 'Clear',
  quiz: 'Quiz',
  quizTitle: 'Test your knowledge',
  quizIntro:
    'See how well you know the accounts: four answers per question, one is right. Start with the easy level.',
  quizSection: 'Section',
  quizModeTitle: 'Questions',
  quizMode: { mixed: 'Mixed', name: 'Number → name', number: 'Name → number' },
  quizSize: 'Number of questions',
  quizStart: 'Start',
  quizBest: (c, n) => `Best result: ${c} of ${n}`,
  quizTooFew: 'Not enough accounts in this section for a quiz.',
  quizAskName: (n) => `What is account ${n} called?`,
  quizAskNumber: (name) => `What is the number of “${name}”?`,
  quizProgress: (i, n) => `Question ${i} of ${n}`,
  quizNext: 'Next',
  quizShowResult: 'See result',
  quizCorrect: 'Correct!',
  quizWrong: 'Wrong',
  quizQuit: 'Quit',
  quizScore: (c, n) => `${c} of ${n}`,
  quizNewBest: 'New best!',
  quizPraise: ['Excellent!', 'Good job!', 'Not bad, keep practicing.', 'Try again.'],
  quizMistakes: 'Review mistakes',
  quizNoMistakes: 'No mistakes!',
  quizYourAnswer: 'Your answer',
  quizRightAnswer: 'Correct answer',
  quizAgain: 'Try again',
  quizRetryMistakes: 'Practice mistakes',
  quizSettings: 'Quiz settings',
  quizKeysHint: 'Keys: 1–4 to answer, Enter to continue',
  quizStepWhat: 'What to learn',
  quizStepHow: 'Question type',
  quizStepLevel: 'Difficulty',
  quizModeHint: {
    mixed: 'Both kinds of questions',
    name: 'See a number — pick the name',
    number: 'See a name — pick the number',
  },
  quizLevel: {
    easy: ['Easy', 'Wrong answers look nothing like the right one'],
    normal: ['Normal', 'All answers come from the same section'],
    hard: ['Hard', 'Similar accounts from one group — exam level'],
  },
  quizMinutes: (n) => `≈ ${n} min`,
  quizAskNameLead: 'What is this account called?',
  quizAskNumberLead: 'What is this account’s number?',
  quizHintLabel: 'Hint: remove two wrong answers',
  quizGroup: 'Part of group',
  quizOpenAccount: 'Open account',
  quizTime: 'Time',
  quizHintsUsed: (n) => `Hints: ${n}`,
  quizReview: 'Question review',
  quizWithHint: 'with hint',
  copyLink: 'Copy link',
  shareEmail: 'Email',
  tips: [
    'Press / or Ctrl+K to search',
    '★ adds an account to favorites',
    'Copy a link to any account and send it',
  ],
  linkCopied: 'Link copied',
  numberInPlans: (n) => `Account ${n} exists in several charts`,
  searchShortcut: 'Search: / or Ctrl+K',
  home: 'Home',
  catalog: 'Accounts',
  landingTitle: 'Tajikistan’s charts of accounts in one place',
  landingLead: 'Four official charts of accounts in Tajik, Russian and English. Find any account by number or name in a second.',
  openCatalog: 'Open the reference',
  takeQuiz: 'Take the quiz',
  problemTitle: 'Why it exists',
  problemText:
    'Charts of accounts are scattered across resolutions, orders, PDFs and websites, often in only one language. Finding an account number and what it is used for means paging through hundreds of pages.',
  solutionText:
    'Naqshai Hisobho puts them into one reference: names in three languages, descriptions from official documents, the hierarchy from section to sub-account.',
  statsTitle: 'What’s inside',
  statsTotal: (n) => `${n} accounts in total`,
  featuresTitle: 'Features',
  features: {
    languages: ['Three languages', 'Tajik, Russian and English. Every account name in all three.'],
    search: ['Fast search', 'By number, name and description. “хисоб” finds “ҳисоб”.'],
    quiz: ['Quiz for students', 'Number ↔ name, mistake review and best results.'],
    export: ['Export to Excel', 'Download a whole chart as Excel or CSV.'],
    offline: ['Offline', 'The Android app works without internet.'],
    free: ['Free', 'No ads, no sign-up.'],
  },
  playTitle: 'Android app',
  playText:
    'Works offline. The app is in closed testing on Google Play: open the link, become a tester and install it.',
  playButton: 'Google Play (testing)',
  playHint: 'Can’t join? Message us on Telegram.',
  exportTitle: 'Export a chart',
  exportText: 'Download a chart of accounts to work with it in Excel or Google Sheets.',
  exportFormat: 'Format',
  exportWithDescriptions: 'With descriptions',
  exportDownload: 'Download',
  exportHeaders: { plan: 'Chart', number: 'Number', parent: 'Parent account', level: 'Level', name: 'Name', description: 'Description' },
  exportPlan: 'Chart',
  exportAllPlans: 'All charts',
  exportScope: 'What to export',
  exportWholePlan: 'Whole chart',
  exportFavorites: (n) => `Favorites (${n})`,
  exportRows: (n) => `Rows in file: ${n}`,
  exportEmpty: 'No favorites yet — tap ★ in the list.',
}

export const STRINGS: Record<Language, Strings> = { tj, ru, en }
