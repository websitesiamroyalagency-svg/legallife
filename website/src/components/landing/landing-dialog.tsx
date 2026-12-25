import { ArrowUpRightIcon, ChevronRightIcon, CopyIcon, LockKeyholeIcon, MessagesSquareIcon, MessageSquareTextIcon } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button, buttonVariants } from '@/components/ui/button'
import { Dialog, DialogDescription, DialogSheet, DialogTrigger } from '@/components/ui/dialog'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

import { ContactActions } from './contact-actions'
import type { contactLinks } from './contact-links'
import { consultationCopy, feedbackCopy, messageTopics, type Language } from './landing-content'

const copy = {
  ru: {
    consultation: consultationCopy.ru.title,
    documents: 'Как начать',
    firstContact: 'Без имён и документов',
    example: 'Пример первого сообщения',
    title: 'Пример обращения',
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
      <Button type="button" variant="raised" onClick={copyText}>
        <CopyIcon aria-hidden="true" />
        {labels.copy}
      </Button>
      <p role="status" className="mt-2 text-base text-muted-foreground empty:mt-0">
        {result && labels[result]}
      </p>
    </div>
  )
}

function MessageExample({ lang, initialTopic }: { lang: Language; initialTopic: number }) {
  const [topic, setTopic] = useState(initialTopic)
  const id = useId()
  const labels = copy[lang]
  const items = messageTopics(lang)
  return (
    <>
      <div>
        <label htmlFor={id} className="mb-2 block text-base">{labels.topic}</label>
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
      <p aria-live="polite" className="select-text font-editorial text-[length:var(--quote-size)] leading-snug">{items[topic].message}</p>
      <CopyMessage key={items[topic].message} message={items[topic].message} lang={lang} />
      <DialogDescription variant="note">
        <LockKeyholeIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
        {labels.note}
      </DialogDescription>
    </>
  )
}

const icons = {
  consultation: MessagesSquareIcon,
  documents: LockKeyholeIcon,
  example: MessageSquareTextIcon,
}

type LandingDialogProps = { lang: Language } & (
  | { kind: 'example'; topic?: number }
  | { kind: 'documents' }
  | { kind: 'consultation'; links: ReturnType<typeof contactLinks> }
)

export function LandingDialog(props: LandingDialogProps) {
  const { lang, kind } = props
  const labels = copy[lang]
  const consultation = consultationCopy[lang]
  const Icon = icons[kind]
  const example = kind === 'example'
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
        if (next) setRestoreFocus(true)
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
        <DialogTrigger ref={trigger} variant={example ? 'row' : 'inline'} className={example ? 'w-full' : undefined}>
          <Icon aria-hidden="true" className="size-4.5 shrink-0 stroke-[1.6] text-primary" />
          <span>
            {labels[kind]}
            {kind === 'documents' && <span className="block text-primary @md:ml-3 @md:inline @md:border-l @md:pl-3">{labels.firstContact}</span>}
          </span>
          {example
            ? <ArrowUpRightIcon aria-hidden="true" className="ml-auto size-5 shrink-0" />
            : <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />}
        </DialogTrigger>
      )}
      <DialogSheet
        lang={lang}
        title={example ? labels.title : labels[kind]}
        closeLabel={labels.close}
        finalFocus={restoreFocus}
      >
        {props.kind === 'example' ? <MessageExample lang={lang} initialTopic={props.topic ?? 0} /> : (
          <DialogDescription variant="body">
            {kind === 'consultation' ? `${consultation.intro} ${consultation.next}` : feedbackCopy[lang].details}
          </DialogDescription>
        )}
        {props.kind === 'consultation' && (
          <div className="grid gap-3">
            <ContactActions lang={lang} links={props.links} />
          </div>
        )}
      </DialogSheet>
    </Dialog>
  )
}
