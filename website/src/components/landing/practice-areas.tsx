import { ArrowUpRightIcon } from 'lucide-react'
import { useId } from 'react'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

import { contactLinks, officeNumbers } from './contact-links'
import { heroCopy, messageTopics, practiceExamples, type Language } from './landing-content'
import { LandingDialog } from './landing-dialog'
import { BrandedHeading, LandingSection, SectionCopy, SectionNumber } from './section-content'
import { practiceSlugs, resourceUrl } from './site-links'

type PracticeArea = { id: keyof typeof practiceSlugs; title: string; description: string }

const details = {
  ru: 'Подробнее об услуге',
  en: 'Service details',
}

type PracticeAreasProps = {
  areas: readonly PracticeArea[]
  id?: string
  lang?: Language
  opened?: string[]
  onOpenChange?: (values: string[]) => void
}

export function PracticeAreas({ areas, id, lang = 'ru', opened, onOpenChange }: PracticeAreasProps) {
  const headingId = useId()
  if (!areas.length) return null
  const [, practice] = heroCopy[lang].actions
  const examples = practiceExamples[lang]
  const topics = messageTopics(lang)
  const { whatsApp } = contactLinks(officeNumbers)
  const preview = !import.meta.env.VITE_WEBSITE_URL
  const newTab = lang === 'ru' ? 'Откроется в новой вкладке' : 'Opens in a new tab'
  const resourceStyle = 'inline-flex min-h-(--control-height) items-center gap-2 rounded-sm text-base font-medium text-primary focus-visible:outline-2 focus-visible:outline-ring'

  return (
    <LandingSection id={id} lang={lang} titleId={headingId} surface="practice">
      <div className="mx-auto max-w-3xl px-5 pt-5 pb-6 @md:px-8 @md:pt-(--landing-section-space)">
        <BrandedHeading title={practice.label} titleId={headingId} />
        <Accordion
          variant="numbered"
          className="mt-5"
          value={opened}
          onValueChange={onOpenChange}
          keepMounted
        >
          {areas.map(({ id: area, title, description }, index) => (
            <AccordionItem key={area} value={area}>
              <AccordionTrigger id={id ? `${id}-${area}` : undefined}>
                <SectionNumber index={index} />
                <span className="wrap-anywhere">{title}</span>
              </AccordionTrigger>
              <AccordionContent>
                <SectionCopy>{description}</SectionCopy>
                {whatsApp && (
                  <LandingDialog kind="draft" lang={lang} topic={topics.findIndex(item => item.area === area)} chat={whatsApp} />
                )}
                {(area === 'companies' || area === 'disputes' || area === 'property') && (
                  <div className="mt-3 border-l-2 border-primary/40 pl-4">
                    <h4 className="mb-1 text-base font-medium text-primary">{examples.label}</h4>
                    <SectionCopy>{examples[area]}</SectionCopy>
                    {area === 'companies' && (
                      <a
                        href={resourceUrl('ru', 'articles/company-checklist/#report')}
                        hrefLang="ru"
                        target="_blank"
                        rel="noreferrer"
                        className={resourceStyle}
                      >
                        {lang === 'ru' ? 'Посмотреть пример отчёта' : 'View sample report (Russian)'}
                        <span className="sr-only"> · {newTab}</span>
                        <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0" />
                      </a>
                    )}
                  </div>
                )}
                <a
                  href={resourceUrl(lang, `services/${practiceSlugs[area]}/`)}
                  className={resourceStyle}
                  target={preview ? '_blank' : undefined}
                  rel={preview ? 'noreferrer' : undefined}
                >
                  {details[lang]}<span className="sr-only"> · {title}{preview && ` · ${newTab}`}</span>
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                </a>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </LandingSection>
  )
}
