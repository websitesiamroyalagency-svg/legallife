import { LockKeyholeIcon } from 'lucide-react'
import { useId } from 'react'

import { aboutCopy, feedbackCopy, type Language } from './landing-content'
import { BrandedHeading, LandingSection, SectionCopy } from './section-content'

export function AboutSection({ id, lang, joined }: { id: string; lang: Language; joined: boolean }) {
  const headingId = useId()
  const { title, intro, specialists } = aboutCopy[lang]
  const { privacy, details } = feedbackCopy[lang]

  return (
    <LandingSection id={id} lang={lang} titleId={headingId} surface={joined ? 'sage' : 'practice'} joined={joined}>
      <div className="mx-auto grid max-w-3xl gap-4 px-5 py-(--landing-section-space) @md:px-8">
        <BrandedHeading title={title} titleId={headingId} />
        <SectionCopy relaxed>{intro}</SectionCopy>
        <SectionCopy relaxed>{specialists}</SectionCopy>
        {joined && (
          <div className="mt-1 border-t border-border pt-5">
            <h3 className="flex items-center gap-2 text-base font-medium">
              <LockKeyholeIcon aria-hidden="true" className="size-4.5 shrink-0 text-primary" />
              {privacy}
            </h3>
            <SectionCopy className="mt-2" relaxed>{details}</SectionCopy>
          </div>
        )}
      </div>
    </LandingSection>
  )
}
