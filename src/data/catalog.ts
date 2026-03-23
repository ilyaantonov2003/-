export type ContentItem = {
  id: string
  type: 'book' | 'podcast' | 'blog' | 'external'
  title: string
  topic: string
  url?: string
  description?: string
}

export type ProductItem = {
  id: string
  title: string
  format: string
  priceLevel: 'low' | 'medium' | 'high'
  url?: string
  description?: string
}

export type ServiceItem = {
  id: string
  title: string
  format: string
  priceLevel: 'medium' | 'high'
  url?: string
  description?: string
}

export const CONTENT_CATALOG: Record<string, ContentItem> = {
  book_ch1: { id: 'book_ch1', type: 'book', title: '«Совладельцы», гл. 1 — ТОП-10 проблемных ситуаций', topic: 'Проблемы', url: 'https://partnership.expert/thebook', description: 'Поможет увидеть свою ситуацию в контексте типичных партнёрских проблем и понять, что вы не одни.' },
  book_ch2: { id: 'book_ch2', type: 'book', title: '«Совладельцы», гл. 2 — Диагностика состояния партнерства', topic: 'Диагностика', url: 'https://partnership.expert/thebook', description: 'Даёт инструменты для объективной оценки: где партнёрство сейчас и что требует внимания.' },
  book_ch3: { id: 'book_ch3', type: 'book', title: '«Совладельцы», гл. 3 — Как укрепить партнёрство', topic: 'Укрепление', url: 'https://partnership.expert/thebook', description: 'Конкретные приёмы для усиления партнёрства, пока оно ещё в рабочем состоянии.' },
  book_ch4: { id: 'book_ch4', type: 'book', title: '«Совладельцы», гл. 4 — Что такое доля в бизнесе', topic: 'Доли', url: 'https://partnership.expert/thebook', description: 'Разбирает, что стоит за понятием «доля» и почему равные доли — не всегда справедливо.' },
  book_ch5: { id: 'book_ch5', type: 'book', title: '«Совладельцы», гл. 5 — Как распределять доли', topic: 'Доли', url: 'https://partnership.expert/thebook', description: 'Практические подходы к распределению: от формулы до разговора.' },
  book_ch6: { id: 'book_ch6', type: 'book', title: '«Совладельцы», гл. 6 — Зоны ответственности', topic: 'Роли', url: 'https://partnership.expert/thebook', description: 'Как перейти от «мы оба всем занимаемся» к ясному распределению зон.' },
  book_ch7: { id: 'book_ch7', type: 'book', title: '«Совладельцы», гл. 7 — Кто принимает решения', topic: 'Решения', url: 'https://partnership.expert/thebook', description: 'Система принятия решений — корень большинства партнёрских конфликтов. Эта глава даёт рамку.' },
  book_ch8: { id: 'book_ch8', type: 'book', title: '«Совладельцы», гл. 8 — Партнерское соглашение', topic: 'Соглашение', url: 'https://partnership.expert/thebook', description: 'Что должно быть в соглашении и как его составить — без юридического языка.' },
  book_ch9: { id: 'book_ch9', type: 'book', title: '«Совладельцы», гл. 9 — Кризисы и конфликты', topic: 'Кризисы', url: 'https://partnership.expert/thebook', description: 'Поможет понять механику кризиса: почему он возникает, как развивается и где точки выхода.' },
  book_ch10: { id: 'book_ch10', type: 'book', title: '«Совладельцы», гл. 10 — Как разойтись с партнером', topic: 'Расхождение', url: 'https://partnership.expert/thebook', description: 'Если расхождение неизбежно — эта глава даёт структуру, чтобы пройти его с минимальными потерями.' },
  book_ch11: { id: 'book_ch11', type: 'book', title: '«Совладельцы», гл. 11 — Нужно ли партнерство', topic: 'Вход', url: 'https://partnership.expert/thebook', description: 'Честный чек-лист: стоит ли вам вообще входить в партнёрство. Полезен до принятия решения.' },
  book_ch12: { id: 'book_ch12', type: 'book', title: '«Совладельцы», гл. 12 — Как выбрать партнера', topic: 'Вход', url: 'https://partnership.expert/thebook', description: 'Критерии выбора и красные флаги: на что смотреть до того, как станет поздно.' },
  pod_s1e2: { id: 'pod_s1e2', type: 'podcast', title: 'Почему партнерства распадаются?', topic: 'Проблемы', url: 'https://partnership-expert.mave.digital/', description: 'Разбор типичных причин распада — полезно, чтобы увидеть паттерны в своей ситуации.' },
  pod_s1e3: { id: 'pod_s1e3', type: 'podcast', title: 'Как договариваться на берегу?', topic: 'Договорённости', url: 'https://partnership-expert.mave.digital/', description: 'Что нужно обсудить до старта и как это сделать без давления.' },
  pod_s1e4: { id: 'pod_s1e4', type: 'podcast', title: 'Как фиксировать договоренности правильно?', topic: 'Соглашение', url: 'https://partnership-expert.mave.digital/', description: 'Конкретные форматы фиксации — от простого к юридическому.' },
  pod_s1e5: { id: 'pod_s1e5', type: 'podcast', title: 'Кризисы в бизнес-партнёрствах', topic: 'Кризисы', url: 'https://partnership-expert.mave.digital/', description: 'Поможет понять, что кризис — не конец, а сигнал. Разбор стадий и выходов.' },
  pod_s1e6: { id: 'pod_s1e6', type: 'podcast', title: 'Как завершаются партнерства?', topic: 'Расхождение', url: 'https://partnership-expert.mave.digital/', description: 'Если расхождение стоит на повестке — послушайте до принятия решений.' },
  pod_s2e1: { id: 'pod_s2e1', type: 'podcast', title: 'Распределение долей', topic: 'Доли', url: 'https://partnership-expert.mave.digital/' },
  pod_s2e2: { id: 'pod_s2e2', type: 'podcast', title: 'Ролеопределение', topic: 'Роли', url: 'https://partnership-expert.mave.digital/' },
  pod_s2e5: { id: 'pod_s2e5', type: 'podcast', title: 'Архитектор бизнес-партнёрств', topic: 'Партнерская сессия', url: 'https://partnership-expert.mave.digital/' },
  pod_s2e6: { id: 'pod_s2e6', type: 'podcast', title: 'Партнёрское соглашение как чертеж', topic: 'Соглашение', url: 'https://partnership-expert.mave.digital/ep-12' },
  pod_s3e1: { id: 'pod_s3e1', type: 'podcast', title: 'Единственный способ найти хорошего партнера — быть им', topic: 'Вход', url: 'https://partnership-expert.mave.digital/' },
  pod_s3e2: { id: 'pod_s3e2', type: 'podcast', title: 'Если можешь избежать партнерства — избеги', topic: 'Вход', url: 'https://partnership-expert.mave.digital/' },
  pod_s3e3: { id: 'pod_s3e3', type: 'podcast', title: 'Подбор партнера: где найти и как проверить?', topic: 'Вход', url: 'https://partnership-expert.mave.digital/' },
  pod_s3e4: { id: 'pod_s3e4', type: 'podcast', title: 'Что делать, если партнер ведет себя не так?', topic: 'Кризисы', url: 'https://partnership-expert.mave.digital/' },
  pod_s3e5: { id: 'pod_s3e5', type: 'podcast', title: 'Осознанность как основа партнерства', topic: 'Укрепление', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e1: { id: 'pod_s4e1', type: 'podcast', title: 'Бизнес-партнерство бывших коллег', topic: 'Коллеги', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e2: { id: 'pod_s4e2', type: 'podcast', title: 'Бизнес-партнерство супругов', topic: 'Супруги', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e3: { id: 'pod_s4e3', type: 'podcast', title: 'Бизнес-партнерство с родственниками', topic: 'Родственники', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e4: { id: 'pod_s4e4', type: 'podcast', title: 'Бизнес-партнерство с друзьями', topic: 'Друзья', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e5: { id: 'pod_s4e5', type: 'podcast', title: 'Опционы сотрудникам. Топов в партнеры', topic: 'Опционы', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e6: { id: 'pod_s4e6', type: 'podcast', title: 'Бизнес-партнерство продюсера и эксперта', topic: 'Типы', url: 'https://partnership-expert.mave.digital/' },
  pod_s4e7: { id: 'pod_s4e7', type: 'podcast', title: 'Партнерство с инвестором', topic: 'Инвестор', url: 'https://partnership-expert.mave.digital/' },
  pod_s5e5: { id: 'pod_s5e5', type: 'podcast', title: 'Партнерство со стратегическим инвестором', topic: 'Инвестор', url: 'https://partnership-expert.mave.digital/' },
  pod_s6e2: { id: 'pod_s6e2', type: 'podcast', title: 'Партнерство опытного и новичка', topic: 'Конфигурации', url: 'https://partnership-expert.mave.digital/' },
  blog_problems: { id: 'blog_problems', type: 'blog', title: 'Топ-5 проблем с партнером', topic: 'Проблемы', url: 'https://partnership.expert/blog/kak-izbezhat-problem-v-biznese-s-partnerom-instrukciya', description: 'Быстрый обзор самых частых болей — за 5 минут получите карту возможных рисков.' },
  blog_roles: { id: 'blog_roles', type: 'blog', title: 'Уровни ролей партнеров', topic: 'Роли', url: 'https://partnership.expert/blog/urovni-rolej-partnerov-vladelecz-rukovoditel-i-ispolnitel', description: 'Поможет разобраться, на каком уровне вы и ваш партнёр — и где может быть конфликт.' },
  blog_shares: { id: 'blog_shares', type: 'blog', title: 'Как поговорить о перераспределении долей', topic: 'Доли', url: 'https://partnership.expert/blog/kak-pogovorit-s-partnerom-o-pereraspredelenii-dolej', description: 'Скрипт для сложного разговора: как поднять тему без обвинений.' },
  blog_lifecycle: { id: 'blog_lifecycle', type: 'blog', title: 'Жизненный цикл бизнес-партнёрства', topic: 'Диагностика', url: 'https://partnership.expert/blog/chto-nuzhno-znat-o-zhiznennom-czikle-biznes-partnerstva', description: 'Покажет, на какой стадии ваше партнёрство и что типично для этого этапа.' },
  blog_dissolution: { id: 'blog_dissolution', type: 'blog', title: 'Расторжение бизнес-партнёрства', topic: 'Расхождение', url: 'https://partnership.expert/blog/rastorzhenie-biznes-partnerstva-prichiny-i-rezultaty', description: 'Реалистичный разбор процесса расхождения — что ожидать и к чему готовиться.' },
  blog_legal: { id: 'blog_legal', type: 'blog', title: 'Как оформить партнёрство: ООО или ИП?', topic: 'Юридическое', url: 'https://partnership.expert/blog/kak-oformit-biznes-partnerstvo-ooo-ili-ip', description: 'Базовый юридический ликбез — какая форма подходит вашей ситуации.' },
  blog_mediation: { id: 'blog_mediation', type: 'blog', title: 'Что такое медиация и когда она нужна', topic: 'Медиация', url: 'https://partnership.expert/blog/dogovorites-mirno-chto-takoe-mediacziya-i-kogda-ona-nuzhna', description: 'Если вы рассматриваете привлечение третьей стороны — узнайте, как работает медиация.' },
  blog_find_partner: { id: 'blog_find_partner', type: 'blog', title: 'Как найти партнера за 4 шага', topic: 'Вход', url: 'https://partnership.expert/blog/kak-nayti-khoroshego-partnera-po-biznesu-za-4-shaga', description: 'Пошаговый алгоритм поиска и проверки потенциального партнёра.' },
  blog_communication: { id: 'blog_communication', type: 'blog', title: 'Как наладить отношения с партнером', topic: 'Укрепление', url: 'https://partnership.expert/blog/kak-naladit-otnosheniya-s-biznes-partnerom', description: 'Практические приёмы для восстановления конструктивного диалога.' },
  blog_5rules: { id: 'blog_5rules', type: 'blog', title: '5 золотых правил бизнеса в партнерстве', topic: 'Укрепление', url: 'https://partnership.expert/pyat_zolotyh_pravil_biznesa_v_partnerstve', description: 'Компактный свод принципов, которые работают в любой конфигурации партнёрства.' },
  blog_10questions: { id: 'blog_10questions', type: 'blog', title: 'Главные вопросы, о которых нужно договориться', topic: 'Договорённости', url: 'https://partnership.expert/glavnie-voprosi-o-kotorih-nujno-dogovoritsia', description: 'Чек-лист ключевых тем — используйте как повестку для первого серьёзного разговора.' },
  blog_crises: { id: 'blog_crises', type: 'blog', title: 'Кризисы и конфликты: почему это нормально', topic: 'Кризисы', url: 'https://partnership.expert/blog/krizisy-i-konflikty-v-partnerstve-pochemu-eto-normalno', description: 'Снимет тревогу: кризис — это не конец, а нормальная часть партнёрского цикла.' },
  blog_disagreements: { id: 'blog_disagreements', type: 'blog', title: 'Почему возникают разногласия и как их решить', topic: 'Кризисы', url: 'https://partnership.expert/blog/pochemu-voznikayut-raznoglasiya-s-partnerom-i-kak-ikh-reshit', description: 'Механика разногласий и конкретные шаги к их разрешению.' },
  blog_corp_conflict: { id: 'blog_corp_conflict', type: 'blog', title: 'Что такое корпоративный конфликт', topic: 'Кризисы', url: 'https://partnership.expert/blog/chto-takoe-korporativnyj-konflikt-i-kak-on-voznikaet' },
  blog_fraud: { id: 'blog_fraud', type: 'blog', title: 'Партнер обманывает: как защитить бизнес', topic: 'Защита', url: 'https://partnership.expert/partner-zabral-biznes' },
  blog_investments: { id: 'blog_investments', type: 'blog', title: 'Методы привлечения инвестиций', topic: 'Инвестор', url: 'https://partnership.expert/blog/metody_privlecheniya_investicij_v_biznese' },
  blog_options: { id: 'blog_options', type: 'blog', title: 'Опцион сотруднику: мотивация и риски', topic: 'Опционы', url: 'https://partnership.expert/blog/kak-motivirovat-i-pooschryat-minimiziruya-riski-dlya-kompanii' },
  blog_types: { id: 'blog_types', type: 'blog', title: 'Виды партнерств в бизнесе', topic: 'Типы', url: 'https://partnership.expert/vidy_partnerstv_v_biznese' },
  forbes_field: { id: 'forbes_field', type: 'external', title: 'Forbes — Как не превратить компанию в поле боя', topic: 'Кризисы', url: 'https://www.forbes.ru/svoi-biznes/534760-sovladel-cy-kak-ne-prevratit-kompaniu-v-pole-boa-sovety-mediatora-dmitria-gric', description: 'Внешний взгляд на конфликты между совладельцами — от Forbes.' },
  inc_crisis: { id: 'inc_crisis', type: 'external', title: 'Inc — Как заметить кризис до конфликта', topic: 'Кризисы', url: 'https://incrussia.ru/share/molchanie-ubivaet/', description: 'Сигналы, которые появляются задолго до открытого конфликта.' },
  inc_divorce: { id: 'inc_divorce', type: 'external', title: 'Inc — Как «развестись» с партнером', topic: 'Расхождение', url: 'https://incrussia.ru/understand/razvestis-krasivo/', description: 'Как пройти расхождение цивилизованно — разбор от Inc.' },
  inc_lighthouse: { id: 'inc_lighthouse', type: 'external', title: 'Inc — Маяки и вышки: советы на старте', topic: 'Договорённости', url: 'https://incrussia.ru/understand/mayaki-i-vyshki/', description: 'Что зафиксировать на старте, чтобы потом не жалеть — советы от Inc.' },
}

export const PRODUCT_CATALOG: Record<string, ProductItem> = {
  prod_book: { id: 'prod_book', title: 'Книга «Совладельцы»', format: '288 стр.', priceLevel: 'low', url: 'https://partnership.expert/thebook', description: 'Главный ресурс по партнёрству на русском языке. Даёт системную картину и конкретные инструменты.' },
  prod_workbook: { id: 'prod_workbook', title: 'Рабочая тетрадь «Наше партнерское соглашение»', format: '30 вопросов, 128 стр.', priceLevel: 'low', url: 'https://partnership.expert/shop', description: '30 вопросов, которые нужно обсудить с партнёром. Структурирует разговор и фиксирует договорённости.' },
  prod_cards: { id: 'prod_cards', title: 'Карточки «Партнерская сессия Грица»', format: '111 вопросов', priceLevel: 'low', url: 'https://partnership.expert/box', description: '111 вопросов для глубокого разговора с партнёром. Формат позволяет обсуждать сложные темы безопасно.' },
  prod_course: { id: 'prod_course', title: 'Курс «Партнер»', format: '3-недельный онлайн', priceLevel: 'medium', url: 'https://partnership.expert/course-partner', description: 'Системное погружение в партнёрство за 3 недели — от диагностики до соглашения.' },
  prod_course_base: { id: 'prod_course_base', title: 'Онлайн-курс «База по партнерству»', format: 'Базовый', priceLevel: 'low', description: 'Компактный вводный курс — если нужно быстро разобраться в основах.' },
  prod_pnci: { id: 'prod_pnci', title: 'PNCI-профилирование', format: 'Тест совместимости', priceLevel: 'medium', url: 'https://partnership.expert/pnci', description: 'Объективный тест совместимости — покажет зоны совпадения и потенциального трения.' },
}

export const SERVICE_CATALOG: Record<string, ServiceItem> = {
  svc_session: { id: 'svc_session', title: 'Партнерская сессия', format: 'Сопровождаемый процесс', priceLevel: 'high', url: 'https://partnership.expert' },
  svc_diagnostics: { id: 'svc_diagnostics', title: 'Диагностика состояния партнерства', format: 'Интервью + отчёт за 7 дней', priceLevel: 'medium', url: 'https://partnership.expert/checkup' },
  svc_consultation: { id: 'svc_consultation', title: 'Консультация «Формирование партнерской позиции»', format: 'Онлайн-консультация', priceLevel: 'medium', url: 'https://partnership.expert/position' },
  svc_advising: { id: 'svc_advising', title: 'Систематическая поддержка (эдвайзинг)', format: 'Серия встреч', priceLevel: 'medium', url: 'https://partnership.expert/advising' },
  svc_mediation: { id: 'svc_mediation', title: 'Медиация', format: 'Процесс с медиатором', priceLevel: 'high', url: 'https://partnership.expert/blog/dogovorites-mirno-chto-takoe-mediacziya-i-kogda-ona-nuzhna' },
  svc_retreat: { id: 'svc_retreat', title: 'Партнерский ретрит', format: 'Выездное мероприятие', priceLevel: 'high', url: 'https://partnership.expert/offsajty_razvivajte_otnosheniya_s_partnerom_i_komandoj' },
  svc_intensive: { id: 'svc_intensive', title: 'Интенсив «Совладельцы»', format: 'Программа для совладельцев', priceLevel: 'high', url: 'https://partnership.expert/thebook' },
  svc_starter_calc: { id: 'svc_starter_calc', title: 'Стартовый калькулятор', format: 'Модерируемая сессия 2–3 ч', priceLevel: 'medium' },
}
