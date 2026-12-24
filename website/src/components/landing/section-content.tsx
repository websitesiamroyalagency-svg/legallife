import { cn } from 'cn'
import type { ReactNode } from 'react'

import { SectionHeading } from '@/components/ui/section-heading'

import { BrandMark } from './brand-mark'
import type { Language } from './landing-content'
import styles from './section-surfaces.module.css'

type LandingSectionProps = {
  children: ReactNode
  id?: string
  lang: Language
  titleId: string
  surface: 'practice' | 'process' | 'sage' | 'pine'
  joined?: boolean
}

export function LandingSection({ id, lang, titleId, surface, joined, children }: LandingSectionProps) {
  return (
    <section
      id={id}
      lang={lang}
      tabIndex={id ? -1 : undefined}
      aria-labelledby={titleId}
      className={cn(
        'landing-paper @container text-foreground',
        styles[surface],
        (surface === 'sage' || surface === 'pine') && 'relative isolate',
        joined && surface === 'sage' && styles.toContact,
        joined && surface === 'pine' && styles.fromPaper,
      )}
    >
      {children}
    </section>
  )
}

type BrandedHeadingProps = {
  title: string
  titleId: string
  banner?: boolean
  className?: string
}

export function BrandedHeading({ title, titleId, banner, className }: BrandedHeadingProps) {
  return (
    <SectionHeading
      className={className}
      variant="editorial"
      size={banner ? 'banner' : 'default'}
      eyebrow={<>LegalLife<BrandMark /></>}
      title={title}
      titleId={titleId}
    />
  )
}

export function SectionNumber({ index, large = false }: { index: number; large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn('font-editorial font-normal text-primary italic', large && 'text-center text-2xl leading-tight')}
    >
      {String(index + 1).padStart(2, '0')}
    </span>
  )
}

export function SectionCopy({ children, className, relaxed = false }: {
  children: ReactNode
  className?: string
  relaxed?: boolean
}) {
  return (
    <p className={cn('max-w-(--measure-copy) text-base text-pretty text-muted-foreground', relaxed ? 'leading-relaxed' : 'leading-6', className)}>
      {children}
    </p>
  )
}
