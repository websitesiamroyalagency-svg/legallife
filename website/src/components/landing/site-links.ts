import type { Language, practiceAreas } from './landing-content'

export const homePath = { ru: '/', en: '/en/' } as const

export function pageLanguage(pathname: string): Language {
  return pathname === '/en' || pathname.startsWith(homePath.en) ? 'en' : 'ru'
}

// The detailed pages stay on the main site during partner review.
export function resourceUrl(lang: Language, path: string) {
  return `https://legallife.info${homePath[lang]}${path}`
}

export const practiceSlugs = {
  companies: 'company-due-diligence',
  disputes: 'corporate-disputes',
  property: 'property-due-diligence',
  ownership: 'nominee-shareholders',
  business: 'business-consulting',
  permits: 'licences-permits',
  authorities: 'government-liaison',
} as const satisfies Record<typeof practiceAreas[Language][number]['id'], string>

// Retained service pages link to the contact section without a topic.
export function referringPractice(referrer: string, origin: string) {
  if (!referrer) return
  const url = new URL(referrer)
  if (url.origin !== origin) return
  const prefix = homePath[pageLanguage(url.pathname)]
  return Object.entries(practiceSlugs).find(([, slug]) => url.pathname === `${prefix}services/${slug}/`)?.[0]
}
