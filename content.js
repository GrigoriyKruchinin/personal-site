// Single source of truth for all text on the page (RU + EN).
// The PDF resumes in /cv are built from cv/resume_*.tex — keep them in sync with this file.
window.CONTENT = {
  ru: {
    meta: {
      title: "Григорий Кручинин — Senior Python Engineer · Tech Lead · AI",
      description:
        "Senior Python-инженер и техлид: backend, high-load сбор данных и ETL, агентная разработка с Claude Code. Удалённо, по всему миру.",
    },
    ui: {
      download: "Скачать резюме:",
      themeToLight: "Включить светлую тему",
      themeToDark: "Включить тёмную тему",
      langSwitch: "Switch to English",
      present: "н.в.",
      source: "Код",
      private: "Приватный репозиторий",
    },
    name: "Григорий Кручинин",
    role: "Senior Python Engineer · Tech Lead · AI & Agentic Development",
    location: "Remote · по всему миру",
    sections: {
      about: "Обо мне",
      skills: "Навыки",
      experience: "Опыт работы",
      projects: "Пет-проекты",
      learning: "Курсы и конференции",
      education: "Образование",
      languages: "Языки",
    },
    about: [
      "Senior Python-инженер и техлид с 5 годами коммерческой разработки. Проектирую и довожу до продакшена backend-сервисы, интеграции и системы сбора данных: сейчас как owner веду проект, который ежедневно собирает более 20 млн строк с 200+ сайтов.",
      "Работаю в связке с AI: агентная разработка в Claude Code, настройка фермы агентов, MCP и автоматизация рутины. Это ускоряет поставку и оставляет мне время на архитектуру и качество.",
      "Постоянно учусь: курсы, конференции и собственные продукты, один из которых приносит доход.",
    ],
    skills: [
      { title: "Backend", items: ["Python, asyncio", "FastAPI", "Django / DRF", "SQLAlchemy", "Pydantic"] },
      { title: "Data Engineering", items: ["PostgreSQL, Snowflake, Redis", "ETL, Airflow", "Краулинг: Playwright, Selenium"] },
      { title: "AI & Agentic Development", items: ["Claude Code", "Мультиагентные пайплайны", "MCP", "RAG, prompt engineering"] },
      { title: "Infrastructure", items: ["Docker, Kubernetes", "GitHub Actions (CI/CD)", "AWS, Azure", "Celery, RabbitMQ, Kafka"] },
    ],
    quality: { title: "Quality", items: "pytest · mypy · Ruff · code review" },
    experience: [
      {
        company: "BGaming",
        url: "https://bgaming.com",
        role: "Python Engineer",
        period: ["2025-10", null],
        summary: "Международный разработчик iGaming-продуктов.",
        bullets: [
          "Owner проекта по сбору данных с 200+ партнёрских сайтов: спроектировал и развиваю его; более 20 млн строк в день, ETL-пайплайн от краулинга до загрузки в хранилище, на этих данных BI-инженер строит отчёты в Power BI.",
          "Мои данные лежат в основе контроля промо-договорённостей с партнёрами: бизнес быстро видит в отчётах, соблюдает ли партнёр условия размещения, без ручных проверок.",
          "Сделал краулинг устойчивым на масштабе: управление rate limits, обработка антибот-защиты и капч, мониторинг сбоев.",
          "Отвечаю за проект end-to-end: собираю требования и согласую модель данных с менеджером, тимлидом, BI-аналитиком и дата-инженером.",
        ],
      },
      {
        company: "LLCBOOSTER GROUP",
        role: "Python Developer",
        period: ["2024-11", "2025-10"],
        summary: "Сервис регистрации и сопровождения бизнеса в США.",
        bullets: [
          "Построил омниканальный helpdesk: обращения из Email, WhatsApp и Telegram в одной очереди, автоперевод и ответ в исходный канал. Скорость обработки выросла на 60%, время ответа сократилось в 2,5 раза.",
          "Повысил стабильность модулей сбора данных: устойчивость к антибот-защите (hCaptcha, reCAPTCHA, Cloudflare), меньше сбоев.",
          "Разработал модуль автозаполнения PDF-форм разных форматов: меньше ручной работы и ошибок в документах.",
          "Настроил Telegram-уведомления и алерты об ошибках: команда быстрее реагирует на инциденты.",
        ],
      },
      {
        company: "OnlyFace",
        role: "Python Tech Lead",
        period: ["2022-11", "2024-10"],
        summary: "Социальная платформа с заменой лиц в реальном времени.",
        bullets: [
          "Как техлид отвечал за backend продукта и ключевые интеграции.",
          "Запустил монетизацию на Stripe: подписки и разовые платежи.",
          "Внедрил KYC-верификацию через SumSub для защиты от мошенничества.",
          "Реализовал вход через Google, X (Twitter) и Telegram: проще регистрация, больше новых пользователей.",
        ],
      },
      {
        company: "Вангер",
        role: "Python Developer",
        period: ["2021-11", "2022-11"],
        summary: "Студия разработки сайтов и приложений.",
        bullets: [
          "Разработал LLM-ассистента в Telegram на YandexGPT, который отвечает по данным сайта клиента (RAG-подход).",
          "Реализовал мультисетевой криптокошелёк и систему транзакций для игровой платформы.",
          "Автоматизировал бронирование звонков с инвесторами через Calendly и Google Calendar API, без конфликтов в расписании.",
        ],
      },
    ],
    projects: [
      { name: "Relocant Hub", text: "Сервис для релокантов, который я развиваю как небольшой бизнес: помогает людям и приносит небольшой доход.", url: null },
      { name: "Ashen Crowns", text: "Пошаговая стратегия с RPG-элементами в духе «Героев меча и магии».", url: null },
      { name: "Nexus Spread Scanner", text: "Сканер спредов на нескольких криптобиржах: считает чистый спред с учётом комиссий, проскальзывания и стоимости перевода и присылает алерты в Telegram.", url: "https://github.com/GrigoriyKruchinin/NexusSpreadBot" },
      { name: "Strata", text: "Исследование факторных стратегий на крипто-фьючерсах: честные данные без survivorship bias, учёт всех издержек, walk-forward проверка.", url: "https://github.com/GrigoriyKruchinin/strata-crypto-factors" },
      { name: "Aegis Liquidations", text: "Аналитика ликвидаций на кредитных протоколах Aave и Compound в сетях Base, Arbitrum и Optimism в реальном времени.", url: "https://github.com/GrigoriyKruchinin/aegis-liquidation-bot" },
    ],
    learning: [
      { title: "Claude Code 101", org: "Anthropic" },
      { title: "Анализ данных", org: "DataCamp" },
      { title: "Конференция «Back to Back»", org: "Яндекс", year: "2026" },
    ],
    education: [
      { title: "Нижегородский государственный архитектурно-строительный университет (ННГАСУ)", org: "Высшее образование, бакалавр, строительство", years: "2011 – 2015" },
      { title: "Хекслет", org: "Профессия «Python-разработчик»", years: "2021 – 2022" },
    ],
    languages: [
      { title: "Русский", level: "родной" },
      { title: "English", level: "Limited working proficiency" },
      { title: "Español", level: "базовый" },
    ],
    footer: "Григорий Кручинин",
  },

  en: {
    meta: {
      title: "Grigorii Kruchinin — Senior Python Engineer · Tech Lead · AI",
      description:
        "Senior Python engineer and tech lead: backend, high-volume data collection and ETL, agentic development with Claude Code. Remote, worldwide.",
    },
    ui: {
      download: "Download resume:",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      langSwitch: "Переключить на русский",
      present: "Present",
      source: "Code",
      private: "Private repository",
    },
    name: "Grigorii Kruchinin",
    role: "Senior Python Engineer · Tech Lead · AI & Agentic Development",
    location: "Remote · worldwide",
    sections: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Side projects",
      learning: "Courses & conferences",
      education: "Education",
      languages: "Languages",
    },
    about: [
      "Senior Python engineer and tech lead with 5 years of commercial experience. I design and ship backend services, integrations and data collection systems; today I own a project that collects 20M+ rows a day from 200+ websites.",
      "I build with AI every day: agentic development in Claude Code, running an agent farm, MCP and automation of routine work. It speeds up delivery and leaves me time for architecture and quality.",
      "I keep learning through courses, conferences and my own products, one of which earns revenue.",
    ],
    skills: [
      { title: "Backend", items: ["Python, asyncio", "FastAPI", "Django / DRF", "SQLAlchemy", "Pydantic"] },
      { title: "Data Engineering", items: ["PostgreSQL, Snowflake, Redis", "ETL, Airflow", "Crawling: Playwright, Selenium"] },
      { title: "AI & Agentic Development", items: ["Claude Code", "Multi-agent workflows", "MCP", "RAG, prompt engineering"] },
      { title: "Infrastructure", items: ["Docker, Kubernetes", "GitHub Actions (CI/CD)", "AWS, Azure", "Celery, RabbitMQ, Kafka"] },
    ],
    quality: { title: "Quality", items: "pytest · mypy · Ruff · code review" },
    experience: [
      {
        company: "BGaming",
        url: "https://bgaming.com",
        role: "Python Engineer",
        period: ["2025-10", null],
        summary: "International iGaming content provider.",
        bullets: [
          "Owner of a data collection project covering 200+ partner websites: designed and develop it; 20M+ rows a day, an ETL pipeline from crawling to loading into storage; a BI engineer builds Power BI reports on this data.",
          "My data powers compliance checks of promotional agreements with partners: the business sees in reports whether a partner keeps its placement terms, with no manual checks.",
          "Made crawling reliable at scale: rate-limit management, anti-bot and captcha handling, failure monitoring.",
          "Responsible for the project end to end: gather requirements and agree the data model with the manager, team lead, BI analyst and data engineer.",
        ],
      },
      {
        company: "LLCBOOSTER GROUP",
        role: "Python Developer",
        period: ["2024-11", "2025-10"],
        summary: "US company formation and business support service.",
        bullets: [
          "Built an omnichannel helpdesk: Email, WhatsApp and Telegram requests in one queue, with automatic translation and replies in the original channel. Processing speed up 60%, response time down 2.5x.",
          "Made data collection modules more stable: resilience to anti-bot protection (hCaptcha, reCAPTCHA, Cloudflare), fewer failures.",
          "Developed a PDF form auto-fill module for multiple document formats: less manual work and fewer errors.",
          "Set up Telegram notifications and error alerts so the team reacts to incidents faster.",
        ],
      },
      {
        company: "OnlyFace",
        role: "Python Tech Lead",
        period: ["2022-11", "2024-10"],
        summary: "Real-time face-swap social platform.",
        bullets: [
          "As tech lead, owned the product backend and its key integrations.",
          "Launched monetization on Stripe: subscriptions and one-time payments.",
          "Introduced KYC verification with SumSub to prevent fraud.",
          "Implemented sign-in with Google, X (Twitter) and Telegram: simpler onboarding, more new users.",
        ],
      },
      {
        company: "Vanger",
        role: "Python Developer",
        period: ["2021-11", "2022-11"],
        summary: "Web and app development studio.",
        bullets: [
          "Built an LLM assistant on Telegram with YandexGPT that answers from the client's website data (RAG approach).",
          "Implemented a multi-network crypto wallet and transaction system for a gaming platform.",
          "Automated investor call booking via Calendly and the Google Calendar API, with no scheduling conflicts.",
        ],
      },
    ],
    projects: [
      { name: "Relocant Hub", text: "A service for people relocating abroad that I run as a small business: it helps people and earns a modest income.", url: null },
      { name: "Ashen Crowns", text: "A turn-based strategy game with RPG elements, inspired by Heroes of Might and Magic.", url: null },
      { name: "Nexus Spread Scanner", text: "Spread scanner across several crypto exchanges: computes the net spread after fees, slippage and transfer cost and sends alerts to Telegram.", url: "https://github.com/GrigoriyKruchinin/NexusSpreadBot" },
      { name: "Strata", text: "Factor strategy research on crypto perpetual futures: survivorship-free data, every cost accounted for, walk-forward validation.", url: "https://github.com/GrigoriyKruchinin/strata-crypto-factors" },
      { name: "Aegis Liquidations", text: "Real-time liquidation analytics for the Aave and Compound lending protocols on Base, Arbitrum and Optimism.", url: "https://github.com/GrigoriyKruchinin/aegis-liquidation-bot" },
    ],
    learning: [
      { title: "Claude Code 101", org: "Anthropic" },
      { title: "Data Analysis", org: "DataCamp" },
      { title: "“Back to Back” conference", org: "Yandex", year: "2026" },
    ],
    education: [
      { title: "Nizhny Novgorod State University of Architecture and Civil Engineering (NNGASU)", org: "Bachelor's degree, Civil Engineering", years: "2011 – 2015" },
      { title: "Hexlet", org: "Python Developer program", years: "2021 – 2022" },
    ],
    languages: [
      { title: "Russian", level: "Native" },
      { title: "English", level: "Limited working proficiency" },
      { title: "Spanish", level: "Elementary" },
    ],
    footer: "Grigorii Kruchinin",
  },
};
