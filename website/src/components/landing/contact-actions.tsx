import { ArrowUpRightIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button'

import type { contactLinks } from './contact-links'
import type { Language } from './landing-content'

const copy = {
  ru: { chat: 'Написать в WhatsApp', call: 'Позвонить' },
  en: { chat: 'Message on WhatsApp', call: 'Call' },
}

type ContactActionsProps = {
  lang: Language
  links: ReturnType<typeof contactLinks>
  compact?: boolean
}

export function ContactActions({ lang, links, compact = false }: ContactActionsProps) {
  const labels = copy[lang]
  const actions = [
    { href: links.whatsApp, label: compact ? 'WhatsApp' : labels.chat, Icon: MessageCircleIcon },
    { href: links.phone, label: labels.call, Icon: PhoneIcon },
  ]
  const iconClass = compact ? 'size-5' : 'size-5 text-(--copper-ink)'

  return actions.map(({ href, label, Icon }) => href && (
    <ButtonLink
      key={href}
      href={href}
      variant={compact ? 'inverse' : 'paper'}
      size={compact ? 'default' : 'lg'}
      startIcon={<Icon aria-hidden="true" className={iconClass} />}
      endIcon={!compact && <ArrowUpRightIcon aria-hidden="true" className={iconClass} />}
    >
      {label}
    </ButtonLink>
  ))
}
