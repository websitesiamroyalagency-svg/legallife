import { cn } from 'cn'
import { useEffect, useState } from 'react'

import { ContactActions } from './contact-actions'
import { contactLinks, type ContactNumbers } from './contact-links'

type MobileContactBarProps = ContactNumbers & {
  lang?: 'ru' | 'en'
  intro?: HTMLElement | null
  /** The full contact section, supplied via a callback ref on the page. */
  contactSection?: HTMLElement | null
}

/** Place last in the page's scroll container so the last content can scroll above the bar. */
export function MobileContactBar({ lang = 'ru', intro, contactSection, ...numbers }: MobileContactBarProps) {
  const links = contactLinks(numbers)
  const [contactsVisible, setContactsVisible] = useState(false)
  const [pastIntro, setPastIntro] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === intro) setPastIntro(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
        if (entry.target === contactSection) setContactsVisible(entry.isIntersecting)
      }
    })
    if (intro) observer.observe(intro)
    if (contactSection) observer.observe(contactSection)
    return () => observer.disconnect()
  }, [intro, contactSection])

  if ((!links.whatsApp && !links.phone) || (intro !== undefined && !pastIntro) || (contactSection && contactsVisible)) return null

  return (
    <div className="@container sticky bottom-0 z-30" data-slot="mobile-contact-bar">
      <nav
        lang={lang}
        aria-label={lang === 'ru' ? 'Быстрая связь' : 'Quick contact'}
        className={cn(
          'grid auto-cols-fr grid-flow-col gap-3 border-t border-(--surface-edge-accent) bg-(--pine-deep) @max-[19rem]:grid-flow-row @3xl:hidden',
          'pt-3 pr-[max(1rem,var(--safe-area-right))] pb-[calc(1rem+var(--safe-area-bottom))] pl-[max(1rem,var(--safe-area-left))]',
        )}
      >
        <ContactActions lang={lang} links={links} compact />
      </nav>
    </div>
  )
}
