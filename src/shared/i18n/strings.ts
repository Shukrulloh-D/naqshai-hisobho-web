import type { AccountDomain, TextSize, ThemeMode } from '@/shared/config'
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
  planSource: Record<AccountDomain, string>
  chart: string
  groupDescription: (number: string) => string
  plans: string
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
  entries: string
  quizSection: string
  quizLead: string
  quizRange: string
  quizRangeFrom: string
  quizRangeTo: string
  quizRangeCount: (n: number) => string
  quizRangeEmpty: string
  quizSize: string
  quizModes: Record<'train' | 'exam' | 'cards', [title: string, hint: string]>
  quizNew: string
  quizReviewDue: string
  quizLearned: (learned: number, total: number) => string
  quizTimeLimit: string
  quizNoLimit: string
  quizMinutes: (n: number) => string
  quizTimeUp: string
  quizFinish: string
  quizConfirmFinish: string
  quizUnanswered: (n: number) => string
  quizNoAnswer: string
  quizGrade: (n: number) => string
  quizShowAnswer: string
  quizKnow: string
  quizDontKnow: string
  quizCardsLeft: (n: number) => string
  quizPlainWords: string
  quizSource: string
  quizMistakes: string
  quizStreak: (n: number) => string
  quizStart: string
  quizBest: (correct: number, total: number) => string
  quizTooFew: string
  quizProgress: (current: number, total: number) => string
  quizNext: string
  quizShowResult: string
  quizCorrect: string
  quizWrong: string
  quizQuit: string
  quizScore: (correct: number, total: number) => string
  quizNewBest: string
  quizPraise: [excellent: string, good: string, ok: string, low: string]
  quizNoMistakes: string
  quizYourAnswer: string
  quizAgain: string
  quizRetryMistakes: string
  quizSettings: string
  quizAskNameLead: string
  quizAskNumberLead: string
  quizHintLabel: string
  quizGroup: string
  quizTime: string
  quizHintsUsed: (n: number) => string
  quizReview: string
  quizWithHint: string
  // ссылки
  copyLink: string
  shareEmail: string
  linkCopied: string
  numberInPlans: (number: string) => string
  searchShortcut: string
  // главная
  home: string
  catalog: string
  landingTitle: string
  landingLead: (count: string) => string
  landingFind: string
  landingUsesTitle: string
  landingUses: Record<'find' | 'read' | 'entries' | 'learn' | 'export' | 'offline', [title: string, text: string]>
  plansLead: string
  landingExamples: string[]
  landingFullPlan: string
  landingQuizTitle: string
  landingQuizMore: string
  landingApp: string
  landingOffline: string
  exportToExcel: string
  install: string
  installIos: string
  offlineReady: string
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
  planSource: {
    credit: 'БМТ, №181 аз 30.06.2010',
    islamic: 'БМТ, №45 аз 12.04.2018',
    business: 'Вазорати молия, №41 аз 27.05.2011',
    budget: 'Вазорати молия, №173 аз 26.01.2015',
  },
  chart: 'Нақшаи ҳисобҳо',
  groupDescription: (n) => `Тавсифи гурӯҳи ${n}`,
  plans: 'Нақшаҳои ҳисобҳо',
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
  themeName: { system: 'Системавӣ', light: 'Равшан', dark: 'Торик' },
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
  welcomeText: 'Рақам, ном ва тавсифи ҳисобҳои муҳосибӣ. Тест барои донишҷӯён. Бе интернет кор мекунад.',
  chooseLanguage: 'Забонро интихоб кунед',
  allSections: 'Ҳама',
  recent: 'Охирин дидашуда',
  clear: 'Тоза кардан',
  quiz: 'Тест',
  entries: 'Навиштҳо',
  quizSection: 'Бахш',
  quizLead: 'Рақам ва номи ҳисобҳоро барои таҳсил ё кор аз худ кунед.',
  quizRange: 'Рақами ҳисобҳо',
  quizRangeFrom: 'Аз',
  quizRangeTo: 'То',
  quizRangeCount: (n) => `Ҳисобҳо: ${n}`,
  quizRangeEmpty: 'Дар ин фосила ҳисоб нест.',
  quizSize: 'Шумораи саволҳо',
  quizModes: { train: ['Машқ', 'Ҷавоб пас аз ҳар савол'], exam: ['Имтиҳон', 'Баҳо дар охир'], cards: ['Кортҳо', 'Ба ёд оред ва гардонед'] },
  quizNew: 'Нав',
  quizReviewDue: 'Такрор',
  quizLearned: (n, total) => `Омӯхта шуд: ${n} аз ${total}`,
  quizTimeLimit: 'Вақт',
  quizNoLimit: 'Бе маҳдудият',
  quizMinutes: (n) => `${n} дақиқа`,
  quizTimeUp: 'Вақт тамом шуд',
  quizFinish: 'Анҷом',
  quizConfirmFinish: 'Анҷом диҳем?',
  quizUnanswered: (n) => `Бе ҷавоб: ${n}`,
  quizNoAnswer: 'Бе ҷавоб',
  quizGrade: (n) => `Баҳо: ${n}`,
  quizShowAnswer: 'Нишон додани ҷавоб',
  quizKnow: 'Медонам',
  quizDontKnow: 'Намедонам',
  quizCardsLeft: (n) => `Боқӣ монд: ${n}`,
  quizPlainWords: 'Бо суханони содда',
  quizSource: 'Кадом ҳисобҳо',
  quizMistakes: 'Хатоҳо',
  quizStreak: (n) => `${n} пайдарпай`,
  quizStart: 'Оғоз',
  quizBest: (c, n) => `Беҳтарин натиҷа: ${c} аз ${n}`,
  quizTooFew: 'Дар ин бахш барои тест ҳисобҳо кам аст.',
  quizProgress: (i, n) => `Савол ${i} аз ${n}`,
  quizNext: 'Саволи навбатӣ',
  quizShowResult: 'Натиҷа',
  quizCorrect: 'Дуруст!',
  quizWrong: 'Нодуруст',
  quizQuit: 'Баромадан',
  quizScore: (c, n) => `${c} аз ${n}`,
  quizNewBest: 'Натиҷаи нави беҳтарин!',
  quizPraise: ['Аъло!', 'Хуб!', 'Бад нест, боз машқ кунед.', 'Боз кӯшиш кунед.'],
  quizNoMistakes: 'Ҳамаи ҷавобҳо дуруст!',
  quizYourAnswer: 'Ҷавоби шумо',
  quizAgain: 'Боз як бор',
  quizRetryMistakes: 'Хатоҳоро такрор кардан',
  quizSettings: 'Танзимоти тест',
  quizAskNameLead: 'Ин ҳисоб чӣ ном дорад?',
  quizAskNumberLead: 'Рақами ин ҳисоб кадом аст?',
  quizHintLabel: 'Ёрӣ 50/50',
  quizGroup: 'Дохили гурӯҳи',
  quizTime: 'Вақт',
  quizHintsUsed: (n) => `Ёриҳо: ${n}`,
  quizReview: 'Таҳлили саволҳо',
  quizWithHint: 'бо ёрӣ',
  copyLink: 'Нусхаи истинод',
  shareEmail: 'Почтаи электронӣ',
  linkCopied: 'Истинод нусха бардошта шуд',
  numberInPlans: (n) => `Ҳисоби ${n} дар якчанд нақша ҳаст`,
  searchShortcut: 'Ҷустуҷӯ: / ё Ctrl+K',
  home: 'Саҳифаи асосӣ',
  catalog: 'Маълумотнома',
  landingTitle: 'Нақшаи ҳисобҳои Тоҷикистон',
  landingLead: (n) =>
    `Рақам, ном ва таъиноти ҳар ҳисоби муҳосибӣ. Барои муҳосибон ва донишҷӯён: ${n} ҳисоб аз чор нақшаи расмӣ, бо се забон.`,
  landingFind: 'Ёфтан',
  landingUsesTitle: 'Ин ҷо чӣ кор кардан мумкин',
  landingUses: {
    find: ['Ҳисобро ёфтан', 'Аз рӯи рақам, ном ё калима, ҳатто бо хатои навишт.'],
    read: ['Таъиноти онро фаҳмидан', 'Тавсиф аз ҳуҷҷатҳои расмӣ барои ташкилотҳои қарзӣ ва корхонаҳо.'],
    entries: ['Навишти муҳосибӣ ёфтан', 'Дебет ва кредити амалиёти маъмулии корхонаҳо.'],
    learn: ['Ба имтиҳон тайёр шудан', 'Машқ бо таҳлили хатоҳо, имтиҳон ва кортҳо.'],
    export: ['Нақшаро ба Excel гирифтан', 'Пурра, як бахш ё танҳо интихобшуда.'],
    offline: ['Бе интернет кор кардан', 'Баъди боздиди аввал ҳама чиз дар дастгоҳ мемонад.'],
  },
  plansLead: 'Ҳисобро аз рӯи рақам ё ном ҷӯед ё нақшаро интихоб кунед.',
  landingExamples: ['10101', 'касса', 'қарз'],
  landingFullPlan: 'Тамоми нақша',
  landingQuizTitle: 'Худро санҷед',
  landingQuizMore: 'Гузаштан ба тест',
  landingApp: 'Барнома',
  landingOffline: 'Сомона баъди боздиди аввал бе интернет кор мекунад. Онро ба экрани асосӣ илова кардан мумкин аст.',
  exportToExcel: 'Ба Excel зеркашӣ кардан',
  install: 'Насб кардан',
  installIos: 'iPhone: Safari → «Поделиться» → «На экран „Домой“»',
  offlineReady: 'Бе интернет кор мекунад',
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
  planSource: {
    credit: 'НБТ, №181 от 30.06.2010',
    islamic: 'НБТ, №45 от 12.04.2018',
    business: 'Минфин, №41 от 27.05.2011',
    budget: 'Минфин, №173 от 26.01.2015',
  },
  chart: 'План счетов',
  groupDescription: (n) => `Описание группы ${n}`,
  plans: 'Планы счетов',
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
  themeName: { system: 'Системная', light: 'Светлая', dark: 'Тёмная' },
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
  welcomeText: 'Номера, названия и описания бухгалтерских счетов. Тест для студентов. Работает без интернета.',
  chooseLanguage: 'Выберите язык',
  allSections: 'Все',
  recent: 'Недавно просмотренные',
  clear: 'Очистить',
  quiz: 'Тест',
  entries: 'Проводки',
  quizSection: 'Раздел',
  quizLead: 'Запомните номера и названия счетов для учёбы или работы.',
  quizRange: 'Номера счетов',
  quizRangeFrom: 'От',
  quizRangeTo: 'До',
  quizRangeCount: (n) => `Счетов: ${n}`,
  quizRangeEmpty: 'В этом диапазоне нет счетов.',
  quizSize: 'Количество вопросов',
  quizModes: { train: ['Тренировка', 'Ответ после каждого вопроса'], exam: ['Экзамен', 'Оценка в конце'], cards: ['Карточки', 'Вспомните и переверните'] },
  quizNew: 'Новые',
  quizReviewDue: 'Повторить',
  quizLearned: (n, total) => `Выучено ${n} из ${total}`,
  quizTimeLimit: 'Время',
  quizNoLimit: 'Без лимита',
  quizMinutes: (n) => `${n} мин`,
  quizTimeUp: 'Время вышло',
  quizFinish: 'Завершить',
  quizConfirmFinish: 'Точно завершить?',
  quizUnanswered: (n) => `Без ответа: ${n}`,
  quizNoAnswer: 'Без ответа',
  quizGrade: (n) => `Оценка: ${n}`,
  quizShowAnswer: 'Показать ответ',
  quizKnow: 'Знаю',
  quizDontKnow: 'Не знаю',
  quizCardsLeft: (n) => `Осталось: ${n}`,
  quizPlainWords: 'Простыми словами',
  quizSource: 'Какие счета',
  quizMistakes: 'Ошибки',
  quizStreak: (n) => `${n} подряд`,
  quizStart: 'Начать',
  quizBest: (c, n) => `Лучший результат: ${c} из ${n}`,
  quizTooFew: 'В этом разделе слишком мало счетов для теста.',
  quizProgress: (i, n) => `Вопрос ${i} из ${n}`,
  quizNext: 'Дальше',
  quizShowResult: 'Результат',
  quizCorrect: 'Верно!',
  quizWrong: 'Неверно',
  quizQuit: 'Выйти',
  quizScore: (c, n) => `${c} из ${n}`,
  quizNewBest: 'Новый рекорд!',
  quizPraise: ['Отлично!', 'Хорошо!', 'Неплохо, потренируйтесь ещё.', 'Попробуйте ещё раз.'],
  quizNoMistakes: 'Ни одной ошибки!',
  quizYourAnswer: 'Ваш ответ',
  quizAgain: 'Ещё раз',
  quizRetryMistakes: 'Повторить ошибки',
  quizSettings: 'Настройки теста',
  quizAskNameLead: 'Как называется этот счёт?',
  quizAskNumberLead: 'Какой номер у этого счёта?',
  quizHintLabel: 'Подсказка 50/50',
  quizGroup: 'Входит в группу',
  quizTime: 'Время',
  quizHintsUsed: (n) => `Подсказок: ${n}`,
  quizReview: 'Разбор вопросов',
  quizWithHint: 'с подсказкой',
  copyLink: 'Скопировать ссылку',
  shareEmail: 'Почта',
  linkCopied: 'Ссылка скопирована',
  numberInPlans: (n) => `Счёт ${n} есть в нескольких планах`,
  searchShortcut: 'Поиск: / или Ctrl+K',
  home: 'Главная',
  catalog: 'Справочник',
  landingTitle: 'План счетов Таджикистана',
  landingLead: (n) =>
    `Номер, название и назначение любого бухгалтерского счёта. Для бухгалтеров и студентов: четыре официальных плана на трёх языках, всего счетов ${n}.`,
  landingFind: 'Найти',
  landingUsesTitle: 'Что здесь можно',
  landingUses: {
    find: ['Найти счёт', 'По номеру, названию или слову, даже с опечаткой.'],
    read: ['Понять, что на нём учитывают', 'Описания из официальных документов для кредитных организаций и предприятий.'],
    entries: ['Подобрать проводку', 'Дебет и кредит типовых операций предприятия.'],
    learn: ['Подготовиться к экзамену', 'Тренировка с разбором ошибок, экзамен и карточки.'],
    export: ['Забрать план в Excel', 'Целиком, один раздел или только избранное.'],
    offline: ['Работать без интернета', 'После первого визита всё хранится на устройстве.'],
  },
  plansLead: 'Найдите счёт по номеру или названию либо выберите план.',
  landingExamples: ['10101', 'касса', 'кредит'],
  landingFullPlan: 'Весь план',
  landingQuizTitle: 'Проверьте себя',
  landingQuizMore: 'Перейти к тесту',
  landingApp: 'Приложение',
  landingOffline: 'После первого визита сайт работает без интернета. Его можно добавить на главный экран.',
  exportToExcel: 'Скачать в Excel',
  install: 'Установить',
  installIos: 'iPhone: Safari → «Поделиться» → «На экран „Домой“»',
  offlineReady: 'Работает без интернета',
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
  planSource: {
    credit: 'NBT, No. 181 of 30 June 2010',
    islamic: 'NBT, No. 45 of 12 April 2018',
    business: 'Ministry of Finance, No. 41 of 27 May 2011',
    budget: 'Ministry of Finance, No. 173 of 26 January 2015',
  },
  chart: 'Chart of accounts',
  groupDescription: (n) => `Description of group ${n}`,
  plans: 'Charts of accounts',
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
  themeName: { system: 'System', light: 'Light', dark: 'Dark' },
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
  welcomeText: 'Numbers, names and descriptions of accounts. A quiz for students. Works offline.',
  chooseLanguage: 'Choose your language',
  allSections: 'All',
  recent: 'Recently viewed',
  clear: 'Clear',
  quiz: 'Quiz',
  entries: 'Entries',
  quizSection: 'Section',
  quizLead: 'Learn account numbers and names for study or work.',
  quizRange: 'Account numbers',
  quizRangeFrom: 'From',
  quizRangeTo: 'To',
  quizRangeCount: (n) => `Accounts: ${n}`,
  quizRangeEmpty: 'No accounts in this range.',
  quizSize: 'Number of questions',
  quizModes: { train: ['Practice', 'Answer after each question'], exam: ['Exam', 'Grade at the end'], cards: ['Cards', 'Recall, then flip'] },
  quizNew: 'New',
  quizReviewDue: 'Review',
  quizLearned: (n, total) => `Learned ${n} of ${total}`,
  quizTimeLimit: 'Time',
  quizNoLimit: 'No limit',
  quizMinutes: (n) => `${n} min`,
  quizTimeUp: 'Time is up',
  quizFinish: 'Finish',
  quizConfirmFinish: 'Finish now?',
  quizUnanswered: (n) => `Unanswered: ${n}`,
  quizNoAnswer: 'No answer',
  quizGrade: (n) => `Grade: ${n}`,
  quizShowAnswer: 'Show answer',
  quizKnow: 'I know it',
  quizDontKnow: 'I don’t know',
  quizCardsLeft: (n) => `Left: ${n}`,
  quizPlainWords: 'In plain words',
  quizSource: 'Which accounts',
  quizMistakes: 'Mistakes',
  quizStreak: (n) => `${n} in a row`,
  quizStart: 'Start',
  quizBest: (c, n) => `Best result: ${c} of ${n}`,
  quizTooFew: 'Not enough accounts in this section for a quiz.',
  quizProgress: (i, n) => `Question ${i} of ${n}`,
  quizNext: 'Next',
  quizShowResult: 'See result',
  quizCorrect: 'Correct!',
  quizWrong: 'Wrong',
  quizQuit: 'Quit',
  quizScore: (c, n) => `${c} of ${n}`,
  quizNewBest: 'New best!',
  quizPraise: ['Excellent!', 'Good job!', 'Not bad, keep practicing.', 'Try again.'],
  quizNoMistakes: 'No mistakes!',
  quizYourAnswer: 'Your answer',
  quizAgain: 'Try again',
  quizRetryMistakes: 'Practice mistakes',
  quizSettings: 'Quiz settings',
  quizAskNameLead: 'What is this account called?',
  quizAskNumberLead: 'What is this account’s number?',
  quizHintLabel: '50/50 hint',
  quizGroup: 'Part of group',
  quizTime: 'Time',
  quizHintsUsed: (n) => `Hints: ${n}`,
  quizReview: 'Question review',
  quizWithHint: 'with hint',
  copyLink: 'Copy link',
  shareEmail: 'Email',
  linkCopied: 'Link copied',
  numberInPlans: (n) => `Account ${n} exists in several charts`,
  searchShortcut: 'Search: / or Ctrl+K',
  home: 'Home',
  catalog: 'Accounts',
  landingTitle: 'Tajikistan’s chart of accounts',
  landingLead: (n) =>
    `The number, name and purpose of any account. For accountants and students: ${n} accounts from four official charts, in three languages.`,
  landingFind: 'Find',
  landingUsesTitle: 'What you can do',
  landingUses: {
    find: ['Find an account', 'By number, name or a word, even with a typo.'],
    read: ['See what it is used for', 'Descriptions from official documents for credit institutions and businesses.'],
    entries: ['Look up a journal entry', 'Debit and credit for typical business transactions.'],
    learn: ['Prepare for an exam', 'Practice with mistake review, an exam mode and cards.'],
    export: ['Get a chart in Excel', 'The whole chart, one section or just your favorites.'],
    offline: ['Work offline', 'After the first visit everything stays on your device.'],
  },
  plansLead: 'Search by number or name, or choose a chart.',
  landingExamples: ['10101', 'cash', 'loans'],
  landingFullPlan: 'Full chart',
  landingQuizTitle: 'Test yourself',
  landingQuizMore: 'Go to the quiz',
  landingApp: 'App',
  landingOffline: 'After the first visit the site works offline. You can add it to your home screen.',
  exportToExcel: 'Download as Excel',
  install: 'Install',
  installIos: 'iPhone: Safari → Share → Add to Home Screen',
  offlineReady: 'Works offline',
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
