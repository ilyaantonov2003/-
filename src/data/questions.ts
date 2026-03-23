export const STEPS = [
  { id: 1, title: 'О партнёрстве', subtitle: 'Базовая информация о ваших партнёрских отношениях', time: '3 мин' },
  { id: 2, title: 'Зона боли', subtitle: 'Что беспокоит сильнее всего прямо сейчас', time: '3 мин' },
  { id: 3, title: 'Ключевые оси', subtitle: 'Оценка состояния по 5 направлениям', time: '10 мин' },
  { id: 4, title: 'Договорённости и готовность', subtitle: 'Формальная и эмоциональная готовность', time: '5 мин' },
  { id: 5, title: 'Контакт', subtitle: 'Данные для связи и отправки отчёта', time: '3 мин' },
  { id: 6, title: 'Сегмент и результат', subtitle: 'Определяем сегмент и формируем карту', time: '3 мин' },
] as const

export const PARTNER_COUNT_OPTIONS = [
  { value: '0', label: '0 (ещё нет)' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3_4', label: '3–4' },
  { value: '5+', label: '5+' },
] as const

export const DURATION_OPTIONS = [
  { value: 'less_1', label: 'Менее 1 года' },
  { value: '1_3', label: '1–3 года' },
  { value: '3_5', label: '3–5 лет' },
  { value: '5_10', label: '5–10 лет' },
  { value: '10_plus', label: 'Более 10 лет' },
] as const

export const STAGE_OPTIONS = [
  { value: 'potential', label: 'Потенциальное партнёрство' },
  { value: 'existing', label: 'Действующее партнёрство' },
  { value: 'dissolving', label: 'Расходимся / завершаем' },
] as const

export const RELATION_OPTIONS = [
  { value: 'friends', label: 'Друзья' },
  { value: 'spouses', label: 'Супруги' },
  { value: 'relatives', label: 'Родственники' },
  { value: 'colleagues', label: 'Бывшие коллеги' },
  { value: 'investor_operator', label: 'Инвестор и оператор' },
  { value: 'cofounders', label: 'Сооснователи' },
  { value: 'owner_manager', label: 'Владелец и управляющий' },
] as const

export const PAIN_ZONE_OPTIONS = [
  { value: 'roles', label: 'Роли и ответственность' },
  { value: 'contribution', label: 'Вклад и справедливость' },
  { value: 'agreements', label: 'Договорённости' },
  { value: 'conflict', label: 'Конфликт' },
  { value: 'money', label: 'Деньги и финансы' },
  { value: 'power_transfer', label: 'Переход власти' },
  { value: 'entering', label: 'Вход в партнёрство' },
  { value: 'separation', label: 'Разделение / расхождение' },
] as const

export const AXIS_QUESTIONS = [
  {
    id: 'axis_sync',
    question: 'Насколько вы синхронизированы с партнёром по целям, ценностям и принципам?',
    options: [
      { value: 1, label: 'Совсем не синхронизированы' },
      { value: 2, label: 'Скорее не синхронизированы' },
      { value: 3, label: 'Не могу определить' },
      { value: 4, label: 'Скорее синхронизированы' },
      { value: 5, label: 'Очень синхронизированы' },
    ],
  },
  {
    id: 'axis_contribution',
    question: 'Насколько понятен и справедлив вклад каждого партнёра?',
    options: [
      { value: 1, label: 'Совсем непонятен и несправедлив' },
      { value: 2, label: 'Скорее непонятен' },
      { value: 3, label: 'Не могу определить' },
      { value: 4, label: 'Скорее понятен и справедлив' },
      { value: 5, label: 'Полностью понятен и справедлив' },
    ],
  },
  {
    id: 'axis_recognition',
    question: 'Насколько вы сами чувствуете свой вклад признанным и значимым?',
    options: [
      { value: 1, label: 'Совсем не чувствую' },
      { value: 2, label: 'Скорее не чувствую' },
      { value: 3, label: 'Не могу определить' },
      { value: 4, label: 'Скорее чувствую' },
      { value: 5, label: 'Полностью чувствую' },
    ],
  },
  {
    id: 'axis_flexibility',
    question: 'Насколько ваше партнёрство умеет перестраиваться, когда меняются обстоятельства?',
    options: [
      { value: 1, label: 'Совсем не умеет' },
      { value: 2, label: 'Скорее не умеет' },
      { value: 3, label: 'Не могу определить' },
      { value: 4, label: 'Скорее умеет' },
      { value: 5, label: 'Отлично умеет' },
    ],
  },
  {
    id: 'axis_cohesion',
    question: 'Насколько у вас с партнёром есть ощущение «мы на одной стороне»?',
    options: [
      { value: 1, label: 'Совсем нет такого ощущения' },
      { value: 2, label: 'Скорее нет' },
      { value: 3, label: 'Не могу определить' },
      { value: 4, label: 'Скорее есть' },
      { value: 5, label: 'Полностью есть' },
    ],
  },
] as const

export const IMPORTANCE_OPTIONS = [
  { value: 'critical', label: 'Критично важно' },
  { value: 'important', label: 'Важно' },
  { value: 'not_important', label: 'Не важно' },
] as const

export const PARTNER_READINESS_OPTIONS = [
  { value: 'ready', label: 'Да, готовы' },
  { value: 'partly', label: 'Частично готовы' },
  { value: 'not_ready', label: 'Скорее нет' },
  { value: 'unknown', label: 'Не знаю' },
] as const

export const SEGMENT_OPTIONS = [
  { value: 'crisis', label: 'Партнёры в кризисе' },
  { value: 'farsighted', label: 'Дальновидные основатели' },
  { value: 'potential', label: 'Потенциальные партнёры' },
  { value: 'family_transit', label: 'Семейный бизнес в транзите' },
  { value: 'separating', label: 'Разделяющиеся партнёры' },
] as const

export const RED_FLAG_OPTIONS = [
  { value: 'deadlock', label: 'Тупик в решениях' },
  { value: 'broken_promises', label: 'Невыполнение обещаний' },
  { value: 'engagement_drop', label: 'Перекос по вовлечённости' },
  { value: 'separation_talk', label: 'Разговоры о расставании' },
  { value: 'money_tension', label: 'Напряжение по деньгам' },
  { value: 'control_struggle', label: 'Борьба за контроль' },
  { value: 'succession', label: 'Вопрос наследования / передачи' },
  { value: 'no_agreements', label: 'Отсутствие работающих договорённостей' },
  { value: 'closed_topics', label: 'Невозможность обсуждать часть тем' },
] as const

export const LEAD_QUAL_OPTIONS = [
  { value: 'A', label: 'A — высокая вероятность следующего шага' },
  { value: 'B', label: 'B — тёплый лид' },
  { value: 'C', label: 'C — полезный контакт на прогрев' },
  { value: 'D', label: 'D — скорее не квалифицированный лид' },
] as const
