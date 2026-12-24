import { cn } from 'cn'
import { ArrowUpIcon, ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon, type LucideIcon } from 'lucide-react'
import { useSyncExternalStore } from 'react'

import { ButtonLink } from '@/components/ui/button'

import { BrandMark } from './brand-mark'
import { contactLinks, legalName, officeEmail, officeMap, officeNumbers, officePhone } from './contact-links'
import styles from './section-surfaces.module.css'
import { resourceUrl } from './site-links'

// Published office and document links from https://legallife.info/ and /en/.
const links = contactLinks(officeNumbers)
const copy = {
  ru: {
    top: 'Наверх',
    office: 'Основной офис в Паттайе',
    address: '318 Moo 12, 3-й этаж, офис A303',
    hours: 'Пн–пт, 09:00–18:00',
    privacy: 'Политика конфиденциальности',
    cookies: 'Политика cookies',
    documents: 'Документы',
    resources: 'Разделы сайта',
  },
  en: {
    top: 'Back to top',
    office: 'Main office in Pattaya',
    address: '318 Moo 12, 3rd floor, office A303',
    hours: 'Mon–Fri, 09:00–18:00',
    privacy: 'Privacy notice',
    cookies: 'Cookie policy',
    documents: 'Documents',
    resources: 'Explore LegalLife',
  },
}

const resources = [
  { path: 'services/', ru: 'Все услуги', en: 'All services' },
  { path: 'articles/', ru: 'Статьи', en: 'Articles' },
  { path: 'cases/', ru: 'Типовые ситуации', en: 'Example situations' },
  { path: 'faq/', ru: 'Вопросы и ответы', en: 'FAQ' },
  { path: 'about/', ru: 'О компании и офисе', en: 'Company and office' },
]

const linkClass = cn(
  'group flex min-h-(--control-height) max-w-full items-center gap-3 rounded-sm py-2 text-base',
  'hover:text-primary active:text-foreground motion-safe:transition-colors motion-safe:duration-(--motion-fast)',
  'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-ring',
)
const labelClass = 'font-medium underline decoration-primary/50 underline-offset-4 group-hover:decoration-primary'
const iconClass = 'size-5 shrink-0 text-primary stroke-[1.6]'
type FooterLinkProps = {
  href: string | undefined
  label: string
  icon?: LucideIcon
  detail?: string
}

function FooterLink({ href, label, icon: Icon, detail }: FooterLinkProps) {
  return (
    <a
      href={href}
      className={cn(linkClass, detail ? 'grid grid-cols-[auto_1fr_auto] gap-y-1 @2xl:w-fit' : Icon && 'w-fit')}
    >
      {Icon && <Icon aria-hidden="true" className={iconClass} />}
      {Icon ? <span dir={href?.startsWith('tel:') ? 'ltr' : undefined} className={labelClass}>{label}</span> : label}
      {(!Icon || detail) && <ArrowUpRightIcon aria-hidden="true" className="ml-auto size-4.5 shrink-0 text-primary" />}
      {detail && <span className="col-span-2 col-start-2 text-muted-foreground">{detail}</span>}
    </a>
  )
}

type SiteFooterProps = {
  lang: keyof typeof copy
  topHref?: `#${string}`
  compact?: boolean
}

// A static page can outlive its build year. Add the clock-dependent text after hydration.
const subscribe = () => () => {}
const currentYear = () => new Date().getUTCFullYear()
const staticYear = () => null

export function SiteFooter({ lang, topHref = '#top', compact = false }: SiteFooterProps) {
  const year = useSyncExternalStore<number | null>(subscribe, currentYear, staticYear)
  const labels = copy[lang]
  return (
    <footer lang={lang} className={cn('landing-paper @container border-t border-border text-foreground', styles.pineBase)}>
      <div className="mx-auto max-w-6xl px-5 pb-[calc(1.5rem+var(--safe-area-bottom))] wrap-anywhere @md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 py-5 @2xl:py-7">
          <span className="flex items-center gap-1 font-heading text-xl font-semibold tracking-tight @min-[22rem]:gap-2 @min-[22rem]:text-2xl @sm:text-3xl">
            LegalLife
            <BrandMark />
          </span>
          <ButtonLink href={topHref} endIcon={<ArrowUpIcon aria-hidden="true" className={iconClass} />}>
            {labels.top}
          </ButtonLink>
        </div>
        {!compact && (
          <address className="grid grid-cols-1 gap-x-10 gap-y-1 border-t border-border pt-3 pb-5 not-italic @2xl:grid-cols-2 @2xl:py-5">
            <div>
              <FooterLink href={links.phone} label={officePhone} icon={PhoneIcon} />
              <FooterLink href={`mailto:${officeEmail}`} label={officeEmail} icon={MailIcon} />
            </div>
            <div>
              <FooterLink href={officeMap} label={labels.office} icon={MapPinIcon} detail={labels.address} />
              <p className="pl-8 text-base leading-6 text-muted-foreground">{labels.hours}</p>
            </div>
          </address>
        )}
        {!compact && (
          <nav aria-label={labels.resources} className="grid gap-x-7 border-t border-border py-3 @2xl:flex @2xl:flex-wrap">
            {resources.map(item => (
              <FooterLink key={item.path} href={resourceUrl(lang, item.path)} label={item[lang]} />
            ))}
          </nav>
        )}
        <div className="flex flex-col gap-4 border-t border-border pt-2 @4xl:flex-row-reverse @4xl:items-center @4xl:justify-between @4xl:pt-5">
          <nav aria-label={labels.documents} className="flex flex-col gap-x-7 @2xl:flex-row @2xl:flex-wrap">
            <FooterLink href={resourceUrl(lang, 'privacy.html')} label={labels.privacy} />
            <FooterLink href={resourceUrl(lang, 'cookies.html')} label={labels.cookies} />
          </nav>
          <small className="text-base text-muted-foreground">© {year && `${year} `}{legalName}</small>
        </div>
      </div>
    </footer>
  )
}
