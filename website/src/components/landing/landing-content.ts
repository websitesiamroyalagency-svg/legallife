// Service scope and process: https://legallife.info/about/, /services/ and /faq/.
const russian = {
  lang: 'ru',
  title: 'Сложные вопросы.',
  accentLine: 'Взвешенные решения.',
  description: 'Разбираем споры между партнёрами. Проверяем бизнес и недвижимость до сделки.',
  actions: [
    { href: '#contact', label: 'Обсудить ситуацию' },
    { href: '#practice', label: 'Наши направления' },
    { href: '#process', label: 'Как мы работаем' },
  ],
} as const

const english = {
  lang: 'en',
  title: 'Complex matters.',
  accentLine: 'Considered solutions.',
  description: 'We help with disputes between partners and check companies and property before you buy.',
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
    { id: 'property', title: 'Недвижимость', description: 'Проверим документы на объект, полномочия продавца и доступные сведения об обременениях. До внесения депозита поможем уточнить условия его возврата и сроки передачи недвижимости.' },
    { id: 'ownership', title: 'Структура владения', description: 'Проверим признаки номинального владения. Сопоставим сведения об участниках, оплате долей и распределении прав. Укажем, где есть риски и каких подтверждений не хватает.' },
    { id: 'business', title: 'Бизнес-консалтинг', description: 'Составим план запуска или покупки бизнеса в Таиланде. Перед сделкой сопоставим договоры, активы и обязательства компании. При необходимости подключим бухгалтера или тайского юриста.' },
    { id: 'permits', title: 'Лицензии и разрешения', description: 'Уточним, какие разрешения нужны с учётом вида деятельности и места работы компании. Составим список документов и отметим, что нужно запросить или уточнить в ведомстве.' },
    { id: 'authorities', title: 'Работа с госорганами', description: 'Подготовим документы для обращения в тайское ведомство и объясним порядок действий. При необходимости организуем участие переводчика. Сроки рассмотрения и решение зависят от ведомства.' },
  ],
  en: [
    { id: 'companies', title: 'Company due diligence', description: 'Before you buy a business or a stake, we check shareholder records, directors’ powers and available financial statements. Our written report sets out what we reviewed, any discrepancies and what still needs checking.' },
    { id: 'disputes', title: 'Corporate disputes', description: 'We build a timeline and compare payments and correspondence with shareholder decisions. We distinguish verified facts from each party’s account and list questions to discuss with a lawyer.' },
    { id: 'property', title: 'Property', description: 'We review title documents, the seller’s authority and available records of encumbrances. Before you pay a deposit, we help clarify refund terms and the handover date.' },
    { id: 'ownership', title: 'Ownership structure', description: 'We check for signs of nominee ownership by comparing shareholder records, payments for shares and the rights attached to them. We identify risks and gaps in the evidence.' },
    { id: 'business', title: 'Business consulting', description: 'We help you plan how to start or buy a business in Thailand. Before a purchase, we compare the contracts with the company’s assets and liabilities. We can involve an accountant or a Thai lawyer if needed.' },
    { id: 'permits', title: 'Licences and permits', description: 'We identify which permits your business may need based on its activities and location. We list the documents to prepare and the questions to clarify with the relevant authority.' },
    { id: 'authorities', title: 'Government agencies', description: 'We prepare documents for the Thai authority and explain the steps involved. We can arrange for an interpreter if needed. The authority determines the timing and outcome.' },
  ],
} as const

// Illustrations based on /articles/company-checklist/#report and /cases/.
export const practiceExamples = {
  ru: {
    label: 'Условный пример',
    companies: 'В балансе есть долг перед акционером. В договоре указана первоначальная сумма займа. Сколько осталось вернуть? Для ответа нужны данные о погашении и подтверждение остатка.',
    disputes: 'Один партнёр считает, что доля оплачена полностью. Другой оспаривает часть суммы. Сверим даты и суммы переводов с договором и укажем, какие платежи ещё нужно подтвердить.',
  },
  en: {
    label: 'Illustrative example',
    companies: 'The balance sheet shows a shareholder loan. The agreement gives the original amount. How much is still owed? To find out, we need repayment records and confirmation of the outstanding balance.',
    disputes: 'One partner says the stake was paid for in full. The other disputes part of the payment. We compare transfer dates and amounts with the agreement and flag payments that still need evidence.',
  },
}

export const consultationCopy = {
  ru: {
    title: 'Первая консультация',
    label: 'Бесплатно',
    intro: 'Первая консультация бесплатна.',
    next: 'Специалист разберёт ваш вопрос и назовёт стоимость дальнейшей работы. Если решите продолжить, до начала работы согласуем с вами объём и цену.',
  },
  en: {
    title: 'Initial consultation',
    label: 'Free',
    intro: 'The initial consultation is free.',
    next: 'A specialist will discuss your situation and quote a fee for any further work. If you decide to proceed, we’ll agree on the scope and fee before we start.',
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
      question: 'Что проверить перед покупкой доли в компании?',
      response: 'Изучим обязательства компании и выясним, кто принимает ключевые решения.',
      message: 'Здравствуйте. Планирую купить долю в компании в Таиланде. Хочу понять, как проверить её обязательства до сделки. Когда можно это обсудить?',
    },
    {
      area: 'disputes',
      title: 'Спор партнёров',
      question: 'Партнёр выходит из бизнеса. Как договориться о цене его доли?',
      response: 'Сверим платежи с договорённостями и выделим спорные суммы для переговоров.',
      message: 'Здравствуйте. Мой партнёр выходит из бизнеса. Мы по-разному оцениваем его долю. Можем обсудить, как подготовиться к переговорам?',
    },
    {
      area: 'property',
      title: 'Покупка квартиры',
      question: 'Вам прислали договор. Все ли договорённости в нём учтены?',
      response: 'Сверим цену, сроки и условия передачи квартиры с тем, что вы согласовали.',
      message: 'Здравствуйте. Покупаю квартиру в Таиланде и хочу проверить договор до подписания. Когда можно обсудить условия сделки?',
    },
  ],
  en: [
    {
      area: 'companies',
      title: 'Buying a business',
      question: 'What should you check before buying a stake in a company?',
      response: 'We review the company’s obligations and identify who makes key decisions.',
      message: 'Hello. I’m considering buying a stake in a Thai company. I’d like to check its obligations before the purchase. When could we talk?',
    },
    {
      area: 'disputes',
      title: 'A partner dispute',
      question: 'A partner wants to leave. How do you agree on a price for their stake?',
      response: 'We compare payments with your agreements and flag disputed amounts for negotiation.',
      message: 'Hello. My business partner is leaving the company. We disagree on the value of their stake. Could we discuss how to prepare for negotiations?',
    },
    {
      area: 'property',
      title: 'Buying an apartment',
      question: 'Does the draft contract reflect what you agreed?',
      response: 'We check the price, timing and handover terms against your agreement.',
      message: 'Hello. I’m buying an apartment in Thailand and would like to review the contract before signing. When could we discuss the terms?',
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
  ]
}
