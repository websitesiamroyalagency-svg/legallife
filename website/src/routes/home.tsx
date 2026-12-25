import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'

import brandMark from '@/components/landing/assets/legallife-mark.png'
import { legalName, officeEmail, officeMap, officeNumbers } from '@/components/landing/contact-links'
import type { Language } from '@/components/landing/landing-content'
import { LandingPage } from '@/components/landing/landing-page'
import { homePath, pageLanguage } from '@/components/landing/site-links'

const metadata = {
  ru: {
    locale: 'ru_RU',
    title: 'Проверка компаний и корпоративные споры в Таиланде | LegalLife',
    description: 'Проверка компаний и недвижимости в Таиланде, анализ рисков и помощь в урегулировании споров между партнёрами. Первая консультация на русском или английском бесплатна.',
  },
  en: {
    locale: 'en_US',
    title: 'Company Due Diligence and Partner Disputes in Thailand | LegalLife',
    description: 'Company and property checks in Thailand, risk analysis and help resolving disputes between business partners. Free initial consultation in English or Russian.',
  },
}

// Keep the business identity already published at legallife.info and /en/.
function PublicMetadata({ origin, lang }: { origin: string; lang: Language }) {
  const ru = new URL(homePath.ru, origin).href
  const en = new URL(homePath.en, origin).href
  const canonical = lang === 'ru' ? ru : en
  const logo = new URL(brandMark, origin).href
  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${ru}#business`,
    name: 'LEGAL LIFE',
    legalName,
    url: ru,
    logo,
    image: logo,
    telephone: officeNumbers.phoneNumber,
    email: officeEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '318 Moo 12, 3rd Floor, Office A303',
      addressLocality: 'Pattaya City, Bang Lamung',
      addressRegion: 'Chon Buri',
      postalCode: '20150',
      addressCountry: 'TH',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 12.904507161830498, longitude: 100.86916268067232 },
    hasMap: officeMap,
    description: metadata[lang].description,
  }
  return (
    <>
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="ru" href={ru} />
      <link rel="alternate" hrefLang="en" href={en} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={logo} />
      <meta property="og:locale" content={metadata[lang].locale} />
      <meta property="og:locale:alternate" content={metadata[lang === 'ru' ? 'en' : 'ru'].locale} />
      <script type="application/ld+json">{JSON.stringify(business).replaceAll('<', '\\u003c')}</script>
    </>
  )
}

function localizedLocation(lang: Language) {
  // The router may not have observed a native fragment change yet.
  const { searchParams, hash } = new URL(window.location.href)
  searchParams.delete('lang')
  return { pathname: homePath[lang], search: searchParams.toString(), hash }
}

export default function Home() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const lang = pageLanguage(pathname)
  const { title, description } = metadata[lang]
  const origin = import.meta.env.VITE_WEBSITE_URL

  function selectLanguage(value: Language) {
    void navigate(localizedLocation(value), { replace: true, preventScrollReset: true })
  }

  // Keep links shared before the English page existed working.
  useEffect(() => {
    const legacy = new URLSearchParams(search).get('lang')
    if (legacy === 'en' || legacy === 'ru') {
      void navigate(localizedLocation(legacy), { replace: true, preventScrollReset: true })
    }
  }, [navigate, search])

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {origin && <PublicMetadata origin={origin} lang={lang} />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:card" content="summary" />

      <a
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        href="#main-content"
      >
        {lang === 'ru' ? 'Перейти к содержанию' : 'Skip to content'}
      </a>
      <LandingPage lang={lang} onLanguageChange={selectLanguage} />
    </>
  )
}
