import { cn } from 'cn'
import { useId } from 'react'

import { heroCopy, type Language } from './landing-content'
import { LandingDialog } from './landing-dialog'
import { BrandedHeading, LandingSection, SectionCopy, SectionNumber } from './section-content'
import styles from './section-surfaces.module.css'

type ProcessStep = { id: string; title: string; description?: string }

type ProcessStepsProps = {
  id?: string
  steps: readonly ProcessStep[]
  lang?: Language
  topic?: number
}

export function ProcessSteps({ id, steps, lang = 'ru', topic }: ProcessStepsProps) {
  const headingId = useId()
  if (!steps.length) return null

  return (
    <LandingSection id={id} lang={lang} titleId={headingId} surface="process">
      <div className={cn('flex items-end pb-6 @md:pb-10', styles.room)}>
        <BrandedHeading
          banner
          className="mx-auto max-w-3xl px-5 @md:px-8"
          title={heroCopy[lang].actions[2].label}
          titleId={headingId}
        />
      </div>
      <div className="mx-auto max-w-3xl px-5 @md:px-8">
        <ol className={cn('grid gap-7 py-(--landing-section-space)', styles.steps)}>
          {steps.map(({ id: key, title, description }, index) => (
            <li key={key}>
              <SectionNumber index={index} large />
              <div>
                <h3 className="font-editorial text-[length:var(--heading-editorial-step)] leading-tight tracking-tight">{title}</h3>
                {description && <SectionCopy className="mt-2">{description}</SectionCopy>}
              </div>
            </li>
          ))}
        </ol>
        <LandingDialog kind="example" lang={lang} topic={topic} />
      </div>
    </LandingSection>
  )
}
