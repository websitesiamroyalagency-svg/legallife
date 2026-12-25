import { ContactActions } from './contact-actions'
import { contactLinks, type ContactNumbers } from './contact-links'
import { LandingDialog } from './landing-dialog'

type MobileContactBarProps = ContactNumbers & {
  lang?: 'ru' | 'en'
  topic?: number
}

/** Place last in the page's scroll container so the last content can scroll above the bar. */
export function MobileContactBar({ lang = 'ru', topic, ...numbers }: MobileContactBarProps) {
  const links = contactLinks(numbers)
  if (!links.whatsApp && !links.phone) return null

  return (
    <div className="@container sticky bottom-0 z-30 border-t border-(--pine-rule) bg-(--pine-deep) print:hidden" data-slot="mobile-contact-bar">
      <nav
        lang={lang}
        aria-label={lang === 'ru' ? 'Быстрая связь' : 'Quick contact'}
        className="mx-auto flex max-w-3xl gap-2.5 pt-2 pr-[max(0.75rem,var(--safe-area-right))] pb-[calc(0.75rem+var(--safe-area-bottom))] pl-[max(0.75rem,var(--safe-area-left))] @lg:gap-4"
      >
        <LandingDialog lang={lang} kind="consultation" links={links} topic={topic} />
        <ContactActions lang={lang} links={links} compact />
      </nav>
    </div>
  )
}
