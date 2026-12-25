// Service scope and process: https://legallife.info/about/, /services/ and /faq/.
const russian = {
  lang: 'ru',
  title: 'От сложных вопросов',
  accentLine: 'к реальным решениям',
  description: 'Проверка компаний и недвижимости, анализ рисков и помощь в урегулировании споров между партнёрами.',
  actions: [
    { href: '#contact', label: 'Обсудить ситуацию' },
    { href: '#practice', label: 'Наши направления' },
    { href: '#process', label: 'Как мы работаем' },
  ],
} as const

const english = {
  lang: 'en',
  title: 'From complex questions',
  accentLine: 'to real solutions',
  description: 'Company and property checks, risk analysis and help resolving disputes between business partners.',
  actions: [
    { href: '#contact', label: 'Discuss your situation' },
    { href: '#practice', label: 'Our practice areas' },
    { href: '#process', label: 'How we work' },
  ],
} as const

export const heroCopy = { ru: russian, en: english }

export const aboutCopy = {
  ru: {
    title: 'О компании',
    intro: 'LegalLife помогает предпринимателям, инвесторам и частным клиентам в Таиланде разобраться в рисках сделки или спора. Обсудить свой вопрос с консультантом можно на русском или английском языке.',
    specialists: 'Мы работаем с адвокатами и тайскими юристами. Если понадобится профильный специалист, обсудим с вами, кого и для какой задачи привлечь.',
  },
  en: {
    title: 'About us',
    intro: 'LegalLife helps business owners, investors and private clients in Thailand understand the risks of a transaction or dispute. You can speak with a consultant in English or Russian.',
    specialists: 'We work with Thai lawyers and advocates. If you need a specialist, we’ll discuss who to involve and how they can help.',
  },
}

export const feedbackCopy = {
  ru: {
    title: 'Отзывы',
    privacy: 'Конфиденциальность',
    details: 'Для первого обращения достаточно назвать тему. Можно без имён и документов. Если понадобятся материалы, специалист отдельно согласует с вами, как их передать.',
  },
  en: {
    title: 'Reviews',
    privacy: 'Confidentiality',
    details: 'Start with a brief description, without names or documents. If we need any documents, a specialist will agree with you on how to share them.',
  },
} as const

export type Language = keyof typeof heroCopy
export type LandingLink = { href: `#${string}`; label: string }

// Keep fragment targets unique when multiple previews share a page.
export function prefixLinks(items: readonly LandingLink[], prefix: string) {
  return items.map(({ href, label }) => ({ href: `#${prefix}${href.slice(1)}` as const, label }))
}

export const practiceAreas = {
  ru: [
    { id: 'companies', title: 'Проверка компаний', description: 'Перед покупкой бизнеса или доли проверим состав акционеров, полномочия директоров и доступную финансовую отчётность. В письменном отчёте укажем, что изучили, где нашли расхождения и что ещё предстоит выяснить.' },
    { id: 'disputes', title: 'Корпоративные споры', description: 'Восстановим ход событий, сопоставим платежи и переписку с решениями участников. Отделим подтверждённые факты от позиций сторон и составим список вопросов для адвоката.' },
    { id: 'property', title: 'Недвижимость', description: 'Проверим документы на объект, полномочия продавца и доступные сведения о задолженностях и обременениях. Покажем, что подтверждено документами и какие вопросы стоит уточнить до внесения депозита.' },
    { id: 'ownership', title: 'Структура владения', description: 'Проверим признаки номинального владения. Сопоставим сведения об участниках, оплате долей и распределении прав. Укажем, где есть риски и каких подтверждений не хватает.' },
    { id: 'business', title: 'Бизнес-консалтинг', description: 'Составим план запуска или покупки бизнеса в Таиланде. Перед сделкой сопоставим договоры, активы и обязательства компании. При необходимости подключим бухгалтера или тайского юриста.' },
    { id: 'permits', title: 'Лицензии и разрешения', description: 'Уточним, какие разрешения нужны с учётом вида деятельности и места работы компании. Составим список документов и отметим, что нужно запросить или уточнить в ведомстве.' },
    { id: 'authorities', title: 'Работа с госорганами', description: 'Подготовим документы для обращения в тайское ведомство и объясним порядок действий. При необходимости организуем участие переводчика. Сроки рассмотрения и решение зависят от ведомства.' },
  ],
  en: [
    { id: 'companies', title: 'Company due diligence', description: 'Before you buy a business or a stake, we check shareholder records, directors’ powers and available financial statements. Our written report sets out what we reviewed, any discrepancies and what still needs checking.' },
    { id: 'disputes', title: 'Corporate disputes', description: 'We build a timeline and compare payments and correspondence with shareholder decisions. We distinguish verified facts from each party’s account and list questions to discuss with a lawyer.' },
    { id: 'property', title: 'Property', description: 'We review title documents, the seller’s authority and available records of debts and encumbrances. We explain what the documents confirm and what to clarify before paying a deposit.' },
    { id: 'ownership', title: 'Ownership structure', description: 'We check for signs of nominee ownership by comparing shareholder records, payments for shares and the rights attached to them. We identify risks and gaps in the evidence.' },
    { id: 'business', title: 'Business consulting', description: 'We help you plan how to start or buy a business in Thailand. Before a purchase, we compare the contracts with the company’s assets and liabilities. We can involve an accountant or a Thai lawyer if needed.' },
    { id: 'permits', title: 'Licences and permits', description: 'We identify which permits your business may need based on its activities and location. We list the documents to prepare and the questions to clarify with the relevant authority.' },
    { id: 'authorities', title: 'Government agencies', description: 'We prepare documents for the Thai authority and explain the steps involved. We can arrange for an interpreter if needed. The authority determines the timing and outcome.' },
  ],
} as const

// Illustrations based on /articles/company-checklist/#report, /cases/ and /articles/property-checklist/.
export const practiceExamples = {
  ru: {
    label: 'Условный пример',
    companies: 'В балансе есть долг перед акционером. В договоре указана первоначальная сумма займа. Сколько осталось вернуть? Для ответа нужны данные о погашении и подтверждение остатка.',
    disputes: 'Один партнёр считает, что доля оплачена полностью. Другой оспаривает часть суммы. Сверим даты и суммы переводов с договором и укажем, какие платежи ещё нужно подтвердить.',
    property: 'Продавец обещает вернуть депозит, если сделка сорвётся. В договоре указана только сумма. До оплаты стоит письменно уточнить условия и срок возврата.',
  },
  en: {
    label: 'Illustrative example',
    companies: 'The balance sheet shows a shareholder loan. The agreement gives the original amount. How much is still owed? To find out, we need repayment records and confirmation of the outstanding balance.',
    disputes: 'One partner says the stake was paid for in full. The other disputes part of the payment. We compare transfer dates and amounts with the agreement and flag payments that still need evidence.',
    property: 'The seller says the deposit is refundable if the sale falls through. The contract only states the amount. Before paying, ask for the refund conditions and deadline in writing.',
  },
}

export const consultationCopy = {
  ru: {
    title: 'Первая консультация',
    label: 'Бесплатно',
    intro: 'Первая консультация бесплатна.',
    next: 'Если решите продолжить, заранее согласуем с вами объём и стоимость работы.',
  },
  en: {
    title: 'Initial consultation',
    label: 'Free',
    intro: 'The initial consultation is free.',
    next: 'If you decide to proceed, we’ll agree on the scope and fee before we start.',
  },
}

export const processSteps = {
  ru: [
    { id: 'contact', title: 'Первая консультация бесплатно', description: consultationCopy.ru.next },
    { id: 'discussion', title: 'Анализ документов', description: 'Согласуем, как передать материалы. Сопоставим документы, отметим расхождения и объясним, какие риски видим.' },
    { id: 'next', title: 'План действий', description: 'Обсудим, что удалось подтвердить, каких сведений не хватает и какие шаги стоит предпринять в первую очередь.' },
  ],
  en: [
    { id: 'contact', title: 'Free initial consultation', description: consultationCopy.en.next },
    { id: 'discussion', title: 'Document review', description: 'We agree on how to share your documents, compare the records and explain any discrepancies and risks we identify.' },
    { id: 'next', title: 'Action plan', description: 'We discuss what we could confirm, what information is still missing and which steps to take first.' },
  ],
}

export const situations = {
  ru: [
    {
      area: 'companies',
      title: 'Покупка бизнеса',
      question: 'Важно знать не только цену бизнеса, но и его реальное состояние.',
      response: 'Наш опыт и комплексная проверка помогут вам объективно оценить бизнес и принять взвешенное решение.',
      message: 'Здравствуйте. Планирую купить бизнес в Таиланде. Как проверить обязательства компании до сделки и что я увижу в отчёте?',
    },
    {
      area: 'disputes',
      title: 'Спор партнёров',
      question: 'Даже у самого сложного конфликта есть путь к решению.',
      response: 'Наш уникальный опыт поможет вам его найти.',
      message: 'Здравствуйте. Мы с партнёром по-разному оцениваем его долю. Какие платежи и документы стоит сверить перед переговорами?',
    },
    {
      area: 'property',
      title: 'Покупка квартиры',
      question: 'Уверенность в покупке начинается с юридической проверки.',
      response: 'Проверим документы на квартиру, наличие задолженностей и обременений. Покажем, чем подтверждены результаты проверки.',
      message: 'Здравствуйте. Покупаю квартиру. Как проверить долги и обременения до внесения депозита? Какие документы это подтвердят?',
    },
  ],
  en: [
    {
      area: 'companies',
      title: 'Buying a business',
      question: 'Look beyond the price to see how the business is really doing.',
      response: 'Our experience and thorough due diligence help you assess the business objectively and make an informed decision.',
      message: 'Hello. I’m buying a business in Thailand. How can I check the company’s liabilities before the deal? What will the report cover?',
    },
    {
      area: 'disputes',
      title: 'A partner dispute',
      question: 'Even the most complex dispute has a path to resolution.',
      response: 'Our unique experience will help you find it.',
      message: 'Hello. My business partner and I disagree on the value of their stake. Which payments and documents should we check before negotiations?',
    },
    {
      area: 'property',
      title: 'Buying an apartment',
      question: 'Confidence in your purchase starts with a legal review.',
      response: 'We’ll review the property documents, check for outstanding debts and encumbrances, and show you the records behind our findings.',
      message: 'Hello. I’m buying an apartment. How can I check for debts and encumbrances before paying a deposit? What records should I ask for?',
    },
  ],
} as const

// The first topics match the photo cards. Other practices have a message only.
type OtherPractice = Exclude<typeof practiceAreas.ru[number]['id'], typeof situations.ru[number]['area']>

const otherMessages: Record<Language, Record<OtherPractice, string>> = {
  ru: {
    ownership: 'Здравствуйте. Хочу проверить структуру владения тайской компанией. Какие сведения понадобятся для начала?',
    business: 'Здравствуйте. Планирую открыть бизнес в Таиланде. Можем обсудить первые шаги?',
    permits: 'Здравствуйте. Хочу уточнить, какие лицензии и разрешения нужны для моей деятельности в Таиланде. Когда можно это обсудить?',
    authorities: 'Здравствуйте. Мне нужно подготовить обращение в тайское ведомство. Можем обсудить порядок действий?',
  },
  en: {
    ownership: 'Hello. I’d like to check the ownership structure of a Thai company. What information would you need to get started?',
    business: 'Hello. I’m planning to start a business in Thailand. Could we discuss the first steps?',
    permits: 'Hello. I’d like to know which licences and permits I need for my business in Thailand. When could we talk?',
    authorities: 'Hello. I need to contact a Thai government agency. Could we discuss how to prepare my request?',
  },
}

export function messageTopics(lang: Language) {
  const messages = otherMessages[lang]
  return [
    ...situations[lang],
    ...practiceAreas[lang].flatMap(({ id, title }) => (
      id in messages ? [{ area: id, title, message: messages[id as OtherPractice] }] : []
    )),
    {
      area: 'general',
      title: lang === 'ru' ? 'Общий вопрос' : 'General enquiry',
      message: lang === 'ru'
        ? 'Здравствуйте. Хочу обсудить свой вопрос с консультантом. Когда можно связаться с вами?'
        : 'Hello. I’d like to discuss a question with a consultant. When would be a good time to talk?',
    },
  ]
}
