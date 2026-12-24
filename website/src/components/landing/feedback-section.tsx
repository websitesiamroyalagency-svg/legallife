import { LockKeyholeIcon } from 'lucide-react'
import { useId, type ReactNode } from 'react'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

import { feedbackCopy } from './landing-content'
import { BrandedHeading, LandingSection, SectionCopy } from './section-content'

type FeedbackSectionProps = {
  lang: keyof typeof feedbackCopy
  id?: string
  joined?: boolean
  children: ReactNode
}

export function FeedbackSection({ lang, id, joined = false, children }: FeedbackSectionProps) {
  const uid = useId()
  if (!children) return null
  const titleId = `${id ?? uid}-title`
  const { title, privacy, details } = feedbackCopy[lang]

  return (
    <LandingSection id={id} lang={lang} titleId={titleId} surface="sage" joined={joined}>
      <div className="grid gap-7 px-5 pt-6 @md:px-8 @md:pt-(--landing-section-space)">
        <BrandedHeading titleId={titleId} title={title} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] items-start gap-5">
          {children}
        </div>
        <Accordion variant="disclosure">
          <AccordionItem value="privacy">
            <AccordionTrigger>
              <LockKeyholeIcon className="size-4.5 shrink-0 text-primary" aria-hidden="true" />
              {privacy}
            </AccordionTrigger>
            <AccordionContent>
              <SectionCopy relaxed>{details}</SectionCopy>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </LandingSection>
  )
}
