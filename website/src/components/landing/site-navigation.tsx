import { cn } from 'cn'
import { ArrowDownRightIcon, MenuIcon, XIcon } from 'lucide-react'
import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'

import type { LandingLink } from './landing-content'

type SiteNavigationProps = {
  items: readonly LandingLink[]
  lang?: 'ru' | 'en'
  languageSwitcher?: ReactNode
}

function subscribeToFragment(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

const readFragment = () => window.location.hash
const serverFragment = () => ''

export function SiteNavigation({ items, lang = 'ru', languageSwitcher }: SiteNavigationProps) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const fragment = useSyncExternalStore(subscribeToFragment, readFragment, serverFragment)

  return (
    <nav
      lang={lang}
      aria-label={lang === 'ru' ? 'Основная навигация' : 'Main navigation'}
      className="landing-paper @container border-b border-border bg-card text-card-foreground"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open && trigger.current?.getClientRects().length) {
          event.preventDefault()
          setOpen(false)
          trigger.current.focus()
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3 px-4 py-3 @md:px-8 @5xl:flex-nowrap @6xl:gap-x-6">
        <span className="mr-auto font-heading text-2xl font-semibold tracking-tight">LegalLife</span>
        {languageSwitcher}
        <Button
          ref={trigger}
          type="button"
          aria-controls={listId}
          aria-expanded={open}
          variant="raised"
          size="trigger"
          className="@5xl:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <XIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
          <span className={languageSwitcher ? '@max-[23rem]:sr-only' : undefined}>{lang === 'ru' ? 'Меню' : 'Menu'}</span>
        </Button>
        <ul
          id={listId}
          className={cn(
            'w-full divide-y divide-border border-t border-border pt-1 @5xl:flex @5xl:w-auto @5xl:flex-wrap @5xl:items-center @5xl:justify-end @5xl:gap-1 @5xl:divide-y-0 @5xl:border-0 @5xl:p-0',
            !open && 'hidden',
          )}
        >
          {items.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={fragment === href ? 'location' : undefined}
                className="flex min-h-(--control-height) items-center justify-between gap-3 rounded-md px-3 text-base font-medium text-muted-foreground outline-none transition-colors duration-(--motion-fast) hover:bg-accent hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:bg-primary/15 aria-[current=location]:text-primary aria-[current=location]:underline aria-[current=location]:decoration-2 aria-[current=location]:underline-offset-4 motion-reduce:transition-none"
                onClick={(event) => {
                  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    setOpen(false)
                  }
                }}
              >
                {label}
                <ArrowDownRightIcon aria-hidden="true" className="size-4 shrink-0 @5xl:hidden" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
