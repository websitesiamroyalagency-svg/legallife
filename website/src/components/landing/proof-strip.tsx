import { cn } from 'cn'
import { LockKeyholeIcon, MapPinIcon, MessagesSquareIcon } from 'lucide-react'

import { consultationCopy } from './landing-content'
import { SectionCopy } from './section-content'

// Practice and office details: https://legallife.info/about/ and https://legallife.info/#contact
const facts = [
  {
    Icon: LockKeyholeIcon,
    ru: {
      title: 'Конфиденциальность',
      description: 'Заранее согласуем с вами, как передать личные документы.',
    },
    en: {
      title: 'Confidentiality',
      description: 'We agree with you in advance on how to share sensitive documents.',
    },
  },
  {
    Icon: MessagesSquareIcon,
    ru: {
      title: consultationCopy.ru.intro,
      description: consultationCopy.ru.next,
    },
    en: {
      title: consultationCopy.en.intro,
      description: consultationCopy.en.next,
    },
  },
  {
    Icon: MapPinIcon,
    ru: {
      title: 'Офис в Паттайе',
      description: <>318 Moo 12, офис A303<br />Пн–пт, 09:00–18:00</>,
    },
    en: {
      title: 'Pattaya office',
      description: <>318 Moo 12, office A303<br />Mon–Fri, 09:00–18:00</>,
    },
  },
]

type ProofStripProps = {
  lang: 'ru' | 'en'
  tone?: 'paper' | 'pine'
  compact?: boolean
}

export function ProofStrip({ lang, tone = 'paper', compact = false }: ProofStripProps) {
  return (
    <section
      lang={lang}
      aria-label={lang === 'ru' ? 'О LegalLife' : 'About LegalLife'}
      className={cn(
        '@container',
        tone === 'pine'
          ? '[background:var(--surface-pine)] text-(--paper) [--border:var(--surface-edge)] [--primary:var(--copper-light)] [--muted-foreground:var(--paper-sage)]'
          : 'bg-(--paper) text-(--paper-ink) [--border:var(--paper-rule)] [--primary:var(--copper-ink)] [--muted-foreground:var(--paper-ink-muted)]',
      )}
    >
      <ul
        role="list"
        className={cn(
          'mx-auto grid max-w-7xl divide-y divide-border px-5 @4xl:grid-cols-3 @4xl:divide-x @4xl:divide-y-0 @4xl:px-0',
          compact ? 'py-1 @4xl:py-5' : 'py-2 @4xl:py-8',
        )}
      >
        {facts.map(({ Icon, ...translations }) => {
          const { title, description } = translations[lang]
          return (
            <li
              key={translations.en.title}
              className={cn(
                'flex min-w-0 gap-4 @4xl:justify-center @4xl:px-6',
                compact ? 'items-center py-4 @4xl:py-1' : 'items-start py-5 @4xl:flex-col @4xl:items-center @4xl:justify-start @4xl:py-0 @4xl:text-center',
              )}
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-6 shrink-0 text-primary" />
              <div className="min-w-0 wrap-anywhere">
                <p className="font-heading text-lg leading-6 font-medium tracking-tight">{title}</p>
                {!compact && (
                  <SectionCopy className="mt-1.5">{description}</SectionCopy>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
