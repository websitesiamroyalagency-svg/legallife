import type { Decorator } from '@storybook/react-vite'
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'

import type { LandingLink } from '@/components/landing/landing-content'

export function PreviewTargets({ items, className }: { items: readonly LandingLink[]; className: string }) {
  return items.map(({ href, label }) => (
    <h2
      key={href}
      id={href.slice(1)}
      tabIndex={-1}
      className={`rounded-md border-l-2 border-primary py-2 pl-4 font-heading text-2xl focus-visible:outline-ring [&:not(:target)]:hidden ${className}`}
    >
      {label}
    </h2>
  ))
}

export const SectionPreview: Decorator = (Story, { parameters }) => (
  <div className="-mx-5 -mt-5 sm:mx-0 sm:mt-0">
    <div className={parameters.wide ? 'mx-auto max-w-6xl' : 'mx-auto max-w-[390px]'}>
      <Story />
    </div>
  </div>
)

// Preserve fragment navigation while keeping calls and external links inside Storybook.
export function LandingPreview({ children, lang, wide }: { children: ReactNode; lang: 'ru' | 'en'; wide: boolean }) {
  const [selection, setSelection] = useState('')
  useEffect(() => {
    if (!selection) return
    const timer = setTimeout(() => setSelection(''), 3000)
    return () => clearTimeout(timer)
  }, [selection])

  function previewLink(event: MouseEvent<HTMLDivElement>) {
    const link = event.target instanceof Element ? event.target.closest('a') : null
    if (!link || link.getAttribute('href')?.startsWith('#')) return
    event.preventDefault()
    setSelection(link.innerText)
  }

  return (
    <div
      lang={lang}
      className={wide ? 'sm:-m-8' : 'mx-auto max-w-[390px] sm:-my-8'}
      onClickCapture={previewLink}
      onAuxClickCapture={previewLink}
      onChangeCapture={() => setSelection('')}
    >
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-(--contact-bar-clearance) z-40 text-center">
        {selection && (
          <span className="inline-block rounded-lg bg-foreground px-4 py-3 text-base wrap-anywhere text-background">
            {lang === 'ru' ? `Выбрано «${selection}»` : `Selected “${selection}”`}
          </span>
        )}
      </div>
    </div>
  )
}
