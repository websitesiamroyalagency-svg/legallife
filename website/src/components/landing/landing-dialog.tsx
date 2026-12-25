import { ArrowUpRightIcon, ChevronRightIcon, CopyIcon, LockKeyholeIcon, MessageCircleIcon, MessagesSquareIcon, MessageSquareTextIcon } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button, ButtonLink, buttonVariants } from '@/components/ui/button'
import { Dialog, DialogDescription, DialogSheet, DialogTrigger } from '@/components/ui/dialog'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

import { ContactActions } from './contact-actions'
import { contactLinks, officeNumbers } from './contact-links'
import { consultationCopy, feedbackCopy, messageTopics, type Language } from './landing-content'

const copy = {
  ru: {
    consultation: consultationCopy.ru.title,
    documents: 'Как начать',
    firstContact: 'Без имён и документов',
    example: 'Пример первого сообщения',
    title: 'Пример обращения',
    draft: 'Подготовить сообщение',
    chat: 'Открыть в WhatsApp',
    edit: 'Текст можно изменить в WhatsApp.',
    back: 'К способам связи',
    topic: 'Тема обращения',
    copy: 'Скопировать текст',
    copied: 'Текст скопирован',
    manual: 'Выделите текст сообщения и скопируйте его вручную.',
    note: 'В первом сообщении можно обойтись без имён и документов.',
    close: 'Закрыть',
  },
  en: {
    consultation: consultationCopy.en.title,
    documents: 'Start here',
    firstContact: 'No names or documents',
    example: 'Sample first message',
    title: 'Sample first message',
    draft: 'Draft a message',
    chat: 'Open in WhatsApp',
    edit: 'You can edit the draft in WhatsApp.',
    back: 'Back to contact options',
    topic: 'Topic',
    copy: 'Copy message',
    copied: 'Message copied',
    manual: 'Select the message and copy it manually.',
    note: 'You can leave names and documents out of your first message.',
    close: 'Close',
  },
}

function CopyMessage({ message, lang }: { message: string; lang: Language }) {
  const [result, setResult] = useState<'copied' | 'manual' | null>(null)
  const labels = copy[lang]

  async function copyText() {
    try {
      await navigator.clipboard.writeText(message)
      setResult('copied')
    } catch {
      setResult('manual')
    }
  }

  return (
    <div>
      <Button type="button" variant="quiet" className="w-full" onClick={copyText}>
        <CopyIcon aria-hidden="true" />
        {labels.copy}
      </Button>
      <p role="status" className="mt-2 text-base text-muted-foreground empty:mt-0">
        {result && labels[result]}
      </p>
    </div>
  )
}

function MessageExample({ lang, initialTopic, chat }: { lang: Language; initialTopic?: number; chat?: string }) {
  const id = useId()
  const labels = copy[lang]
  const items = messageTopics(lang)
  const [topic, setTopic] = useState(initialTopic ?? items.length - 1)
  const message = items[topic].message
  return (
    <>
      <div>
        <label htmlFor={id} className="sr-only">{labels.topic}</label>
        <NativeSelect
          id={id}
          value={topic}
          onChange={event => setTopic(event.target.selectedIndex)}
          variant="paper"
          className="w-full"
        >
          {items.map(({ title, area }, index) => (
            <NativeSelectOption key={area} value={index}>{title}</NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <p aria-live="polite" className="select-text font-editorial text-[length:var(--quote-size)] leading-snug [@media(max-height:700px)]:text-lg [@media(max-height:600px)]:text-base">{message}</p>
      <div className="grid gap-2">
        {chat && (
          <ButtonLink
            href={`${chat}?text=${encodeURIComponent(message)}`}
            rel="noreferrer"
            variant="inverse"
            className="bg-(--pine-deep) hover:bg-(--pine) active:bg-(--pine) focus-visible:outline-(--pine-deep)"
            startIcon={<MessageCircleIcon aria-hidden="true" className="size-5" />}
          >
            {labels.chat}
          </ButtonLink>
        )}
        <CopyMessage key={message} message={message} lang={lang} />
      </div>
      <DialogDescription variant="note" className="gap-2 pt-3 leading-snug">
        <LockKeyholeIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
        <span>{labels.firstContact}. {chat && labels.edit}</span>
      </DialogDescription>
    </>
  )
}

const icons = {
  consultation: MessagesSquareIcon,
  documents: LockKeyholeIcon,
  example: MessageSquareTextIcon,
  draft: MessageSquareTextIcon,
}

type LandingDialogProps = { lang: Language } & (
  | { kind: 'example'; topic?: number }
  | { kind: 'documents' }
  | { kind: 'draft'; topic?: number; chat: string }
  | { kind: 'consultation'; topic?: number; links: ReturnType<typeof contactLinks> }
)

export function LandingDialog(props: LandingDialogProps) {
  const { lang, kind } = props
  const labels = copy[lang]
  const consultation = consultationCopy[lang]
  const Icon = icons[kind]
  const [preparing, setPreparing] = useState(false)
  const example = kind === 'example' || kind === 'draft'
  const trigger = useRef<HTMLButtonElement>(null)
  const [restoreFocus, setRestoreFocus] = useState(true)
  const [open, setOpen] = useState(false)

  // LandingPage owns fragment focus, including sections with tabbable children.
  useEffect(() => {
    if (!open) return
    const closeOnNavigation = () => {
      const { hash } = window.location
      if (hash && !document.getElementById(hash.slice(1))) return
      setRestoreFocus(false)
      // A quick Back can leave focus on the opener before the dialog receives it.
      if (!hash) trigger.current?.blur()
      setOpen(false)
    }
    window.addEventListener('hashchange', closeOnNavigation)
    return () => window.removeEventListener('hashchange', closeOnNavigation)
  }, [open])

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setRestoreFocus(true)
          setPreparing(false)
        }
        setOpen(next)
      }}
    >
      {kind === 'consultation' ? (
        <DialogTrigger
          ref={trigger}
          className={buttonVariants({
            variant: 'paper',
            className: 'h-auto min-h-(--control-height) min-w-0 flex-1 cursor-pointer gap-3 px-1 py-1 leading-tight tracking-tight whitespace-normal focus-visible:outline-(--paper)',
          })}
        >
          <Icon aria-hidden="true" className="hidden size-5 text-primary @min-[24rem]:block" />
          <span className="flex flex-col items-center gap-x-3 wrap-anywhere @3xl:flex-row">
            <span className="font-semibold">{consultation.title}</span>
            <span className="text-primary @3xl:border-l @3xl:pl-3">{consultation.label}</span>
          </span>
        </DialogTrigger>
      ) : (
        <DialogTrigger
          ref={trigger}
          variant={kind === 'draft' ? 'default' : example ? 'row' : 'inline'}
          className={kind === 'draft' ? buttonVariants({
            variant: 'quiet',
            className: 'h-auto min-h-(--control-height) max-w-full px-3 py-2 whitespace-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
          }) : example ? 'w-full' : undefined}
        >
          <Icon aria-hidden="true" className="size-4.5 shrink-0 stroke-[1.6] text-primary" />
          <span>
            {labels[kind]}
            {kind === 'documents' && <span className="block text-primary @md:ml-3 @md:inline @md:border-l @md:pl-3">{labels.firstContact}</span>}
          </span>
          {kind === 'example'
            ? <ArrowUpRightIcon aria-hidden="true" className="ml-auto size-5 shrink-0" />
            : <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />}
        </DialogTrigger>
      )}
      <DialogSheet
        lang={lang}
        title={example || preparing ? labels.title : labels[kind]}
        closeLabel={labels.close}
        finalFocus={restoreFocus}
      >
        {props.kind === 'documents' && <DialogDescription variant="body">{feedbackCopy[lang].details}</DialogDescription>}
        {props.kind === 'consultation' && (
          <>
            {!preparing && (
              <>
                <DialogDescription variant="body">
                  {consultation.intro} {consultation.next}
                  <span className="mt-2 block">{labels.note}</span>
                </DialogDescription>
                <div className="grid gap-3">
                  <ContactActions lang={lang} links={props.links} />
                </div>
              </>
            )}
            {props.links.whatsApp && (
              <Button
                variant={preparing ? 'link' : 'quiet'}
                className={preparing ? 'h-auto min-h-10 justify-start px-0' : 'h-auto min-h-(--control-height) whitespace-normal'}
                onClick={() => setPreparing(!preparing)}
              >
                <MessageSquareTextIcon aria-hidden="true" />
                {preparing ? labels.back : labels.draft}
              </Button>
            )}
            {preparing && <MessageExample lang={lang} initialTopic={props.topic} chat={props.links.whatsApp} />}
          </>
        )}
        {(props.kind === 'draft' || props.kind === 'example') && (
          <MessageExample
            lang={lang}
            initialTopic={props.topic}
            chat={props.kind === 'draft' ? props.chat : contactLinks(officeNumbers).whatsApp}
          />
        )}
      </DialogSheet>
    </Dialog>
  )
}
