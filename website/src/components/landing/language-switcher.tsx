import { homePath } from './site-links'

const languages = [
  { code: 'ru', name: 'Русский' },
  { code: 'en', name: 'English' },
] as const

type Language = (typeof languages)[number]['code']

type LanguageSwitcherProps = {
  value: Language
  onValueChange: (language: Language) => void
  format?: 'short' | 'full'
  inline?: boolean
}

export function LanguageSwitcher({ value, onValueChange, format = 'short', inline = false }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label={value === 'ru' ? 'Язык сайта' : 'Site language'}
      lang={value}
      className={inline
        ? 'inline-grid min-w-0 grid-cols-2'
        : 'inline-grid w-fit min-w-0 grid-cols-2 gap-1 rounded-lg border border-[color:var(--control-edge)] bg-card p-1 shadow-[var(--control-depth-rest)]'}
    >
      {languages.map(({ code, name }) => (
        <a
          key={code}
          lang={code}
          hrefLang={code}
          href={homePath[code]}
          aria-current={value === code ? 'page' : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            if (value !== code) onValueChange(code)
          }}
          onKeyDown={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
            event.preventDefault()
            const link = event.currentTarget
            const other = link.nextElementSibling ?? link.previousElementSibling
            if (other instanceof HTMLAnchorElement) {
              other.focus()
              other.click()
            }
          }}
          className="flex min-h-(--control-height) min-w-(--control-height) items-center justify-center rounded-md px-3 text-base font-medium text-muted-foreground transition-colors duration-(--motion-fast) ease-(--ease-out) hover:bg-accent hover:text-foreground aria-[current=page]:bg-primary/15 aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring motion-reduce:transition-none"
        >
          {format === 'full' ? name : <>{code.toUpperCase()}<span className="sr-only"> — {name}</span></>}
        </a>
      ))}
    </div>
  )
}
