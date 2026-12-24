import { ArrowUpRightIcon } from 'lucide-react'
import { useId } from 'react'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

import { heroCopy, practiceExamples, type Language } from './landing-content'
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
                {(area === 'companies' || area === 'disputes') && (
                  <div className="border-l-2 border-primary/40 pl-4">
                    <h4 className="mb-1 text-base font-medium text-primary">{examples.label}</h4>
                    <SectionCopy>{examples[area]}</SectionCopy>
                  </div>
                )}
                <a
                  href={resourceUrl(lang, `services/${practiceSlugs[area]}/`)}
                  className="inline-flex min-h-(--control-height) items-center gap-2 rounded-sm text-base font-medium text-primary focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {details[lang]}<span className="sr-only"> · {title}</span>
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
