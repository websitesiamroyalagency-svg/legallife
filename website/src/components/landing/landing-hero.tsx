import { cn } from 'cn'
import { ArrowUpRightIcon } from 'lucide-react'
import { useId, type ReactNode } from 'react'

import { ButtonLink } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/section-heading'

import brandMark from './assets/legallife-mark.png'
import { BrandMark } from './brand-mark'
import type { LandingLink } from './landing-content'
import { LandingDialog } from './landing-dialog'
import styles from './landing-hero.module.css'
import surfaces from './section-surfaces.module.css'

type LandingHeroProps = {
  lang: 'ru' | 'en'
  title: string
  accentLine: string
  description: string
  actions: readonly LandingLink[]
  languageSwitcher?: ReactNode
  backdrop?: 'sage' | 'architecture' | 'scales'
  showBrand?: boolean
}

export function LandingHero({
  lang, title, accentLine, description, actions, languageSwitcher, backdrop = 'sage', showBrand = true,
}: LandingHeroProps) {
  const headingId = useId()
  const scales = backdrop === 'scales'

  return (
    <section
      lang={lang}
      aria-labelledby={headingId}
      className={cn(
        'landing-paper @container relative isolate bg-(--surface-sage) text-foreground',
        styles[backdrop],
        backdrop !== 'architecture' && surfaces.paperArcs,
        scales ? surfaces.toPine : 'border-b border-border',
      )}
    >
      <div className={scales ? styles.intro : 'grid grid-cols-1 items-center gap-y-6 px-5 py-8 @md:px-8 @md:py-10 @4xl:gap-y-8 @4xl:py-16'}>
        {scales && (
          <>
            <BrandMark size="hero" className="mt-2" />
            <p className={styles.country}>{lang === 'ru' ? 'Таиланд' : 'Thailand'}</p>
          </>
        )}
        {!scales && (showBrand || languageSwitcher) && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            {showBrand && (
              <img src={brandMark} alt="Legal Life" width={443} height={512} className="h-auto w-14 rounded-md bg-(--pine) p-2" />
            )}
            {languageSwitcher}
          </div>
        )}
        <SectionHeading
          level={1}
          size="hero"
          align={scales ? 'center' : 'left'}
          variant={scales ? 'editorial' : 'default'}
          titleId={headingId}
          title={title}
          accent={accentLine}
          description={description}
          className={scales ? undefined : '@4xl:max-w-[66%]'}
        />
        {backdrop === 'architecture' && <div aria-hidden="true" className={styles.photo} />}
        {actions.length > 0 && (
          <div className={cn('grid min-w-0 grid-cols-1 gap-4', scales ? styles.actions : '@3xl:flex @3xl:flex-wrap')}>
            {actions.map(({ href, label }) => (
              <ButtonLink
                key={href}
                href={href}
                variant="paper"
                size={scales ? 'lg' : 'default'}
                endIcon={scales && <ArrowUpRightIcon aria-hidden="true" className="size-4 text-primary" />}
              >
                {label}
              </ButtonLink>
            ))}
          </div>
        )}
      </div>
      {scales && (
        <div className="grid grid-cols-1 divide-y border-t py-3 @min-[23rem]:grid-cols-2 @min-[23rem]:divide-x @min-[23rem]:divide-y-0">
          <LandingDialog kind="consultation" lang={lang} />
          <LandingDialog kind="documents" lang={lang} />
        </div>
      )}
    </section>
  )
}
