import { ArrowUpRightIcon, ChevronRightIcon, CopyIcon, LockKeyholeIcon, MessagesSquareIcon, MessageSquareTextIcon } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogDescription, DialogSheet, DialogTrigger } from '@/components/ui/dialog'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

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

export function LandingDialog({ lang, kind, topic = 0 }: {
  lang: Language
  kind: keyof typeof icons
  topic?: number
}) {
  const labels = copy[lang]
  const consultation = consultationCopy[lang]
  const Icon = icons[kind]
  const example = kind === 'example'
  const trigger = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(true)
  const [open, setOpen] = useState(false)

  // LandingPage owns fragment focus, including sections with tabbable children.
  useEffect(() => {
    if (!open) return
    restoreFocus.current = true
    const closeOnNavigation = () => {
      const { hash } = window.location
      if (hash && !document.getElementById(hash.slice(1))) return
      restoreFocus.current = false
      // A quick Back can leave focus on the opener before the dialog receives it.
      if (!hash) trigger.current?.blur()
      setOpen(false)
    }
    window.addEventListener('hashchange', closeOnNavigation)
    return () => window.removeEventListener('hashchange', closeOnNavigation)
  }, [open])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger ref={trigger} variant={example ? 'row' : 'inline'} className={example ? 'w-full' : undefined}>
        <Icon aria-hidden="true" className="size-4.5 shrink-0 stroke-[1.6] text-primary" />
        <span>
          {labels[kind]}
          {kind === 'consultation' && <span className="block text-primary">{consultation.label}</span>}
          {kind === 'documents' && <span className="block text-primary">{labels.firstContact}</span>}
        </span>
        {example
          ? <ArrowUpRightIcon aria-hidden="true" className="ml-auto size-5 shrink-0" />
          : <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 text-primary @max-md:ml-auto" />}
      </DialogTrigger>
      <DialogSheet
        lang={lang}
        title={example ? labels.title : labels[kind]}
        closeLabel={labels.close}
        finalFocus={() => restoreFocus.current}
      >
        {example ? <MessageExample lang={lang} initialTopic={topic} /> : (
          <DialogDescription variant="body">
            {kind === 'consultation' ? `${consultation.intro} ${consultation.next}` : feedbackCopy[lang].details}
          </DialogDescription>
        )}
      </DialogSheet>
    </Dialog>
  )
}
