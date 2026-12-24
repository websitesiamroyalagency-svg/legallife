import { ArrowUpRightIcon } from 'lucide-react'
import { useId } from 'react'

import type { Language } from './landing-content'
import { BrandedHeading, LandingSection } from './section-content'
import { resourceUrl } from './site-links'

const guides = [
  {
    slug: 'company-checklist',
    ru: 'Какие документы запросить перед покупкой бизнеса?',
    en: 'Which documents should you request before buying a business?',
  },
  {
    slug: 'nominee-risk',
    ru: 'Почему списка акционеров недостаточно для проверки компании?',
    en: 'What can a shareholder list leave out?',
  },
  {
    slug: 'property-checklist',
    ru: 'Что уточнить у продавца недвижимости до внесения депозита?',
    en: 'What should you ask the property seller before paying a deposit?',
  },
]

export function DealGuides({ id, lang }: { id: string; lang: Language }) {
  const headingId = useId()
  return (
    <LandingSection id={id} lang={lang} titleId={headingId} surface="practice">
      <div className="mx-auto max-w-3xl px-5 py-(--landing-section-space) @md:px-8">
        <BrandedHeading title={lang === 'ru' ? 'Что проверить до сделки' : 'Before you buy'} titleId={headingId} />
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {guides.map(guide => (
            <li key={guide.slug}>
              <a
                href={resourceUrl(lang, `articles/${guide.slug}/`)}
                className="flex min-h-(--control-height-large) items-center justify-between gap-4 rounded-sm py-4 text-base font-medium text-pretty hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {guide[lang]}
                <ArrowUpRightIcon aria-hidden="true" className="size-5 shrink-0 text-primary" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </LandingSection>
  )
}
