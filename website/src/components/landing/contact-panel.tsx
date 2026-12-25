import { cn } from 'cn'
import { useId } from 'react'

import { SectionHeading } from '@/components/ui/section-heading'

import { BrandMark } from './brand-mark'
import { ContactActions } from './contact-actions'
import { contactLinks, type ContactNumbers } from './contact-links'
import { consultationCopy } from './landing-content'
import { LandingDialog } from './landing-dialog'
import { LandingSection } from './section-content'

const copy = {
  ru: {
    title: 'Обсудить',
    emphasis: 'ситуацию',
    privacy: 'Для начала достаточно темы вопроса, без имён и документов.',
  },
  en: {
    title: 'Discuss',
    emphasis: 'your situation',
    privacy: 'A short description is enough. You can leave out names and documents.',
  },
}

type ContactPanelProps = ContactNumbers & {
  id?: string
  lang?: keyof typeof copy
  joined?: boolean
  tone?: 'pine' | 'sage'
  topic?: number
}

export function ContactPanel({ id, lang = 'ru', tone = 'pine', joined = false, topic, ...numbers }: ContactPanelProps) {
  const headingId = useId()
  const links = contactLinks(numbers)
  if (!links.whatsApp && !links.phone) return null

  const labels = copy[lang]

  return (
    <LandingSection id={id} lang={lang} titleId={headingId} surface={tone} joined={joined}>
      <div className="grid grid-cols-1 justify-items-center px-5 py-(--landing-section-space) text-center wrap-anywhere @md:px-8">
        <BrandMark size="ornament" className="mb-4" />
        <SectionHeading
          align="center"
          variant="editorial"
          titleId={headingId}
          title={labels.title}
          accent={labels.emphasis}
        />
        <p className="mt-3 max-w-sm text-base leading-relaxed text-balance text-muted-foreground">
          {consultationCopy[lang].intro}{' '}
          <span className="block">{labels.privacy}</span>
        </p>
        <div className={cn('mt-7 mb-1 grid w-full max-w-sm gap-4', links.whatsApp && links.phone && '@2xl:max-w-2xl @2xl:grid-cols-2')}>
          <ContactActions lang={lang} links={links} />
        </div>
        {links.whatsApp && (
          <div className="mt-4">
            <LandingDialog kind="draft" lang={lang} topic={topic} chat={links.whatsApp} />
          </div>
        )}
      </div>
    </LandingSection>
  )
}
