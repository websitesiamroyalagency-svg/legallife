import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react'
import { useArgs } from 'storybook/preview-api'
import { expect, waitFor } from 'storybook/test'

import { ContactPanel } from '@/components/landing/contact-panel'
import { LanguageSwitcher } from '@/components/landing/language-switcher'
import { MobileContactBar } from '@/components/landing/mobile-contact-bar'
import { ProofStrip } from '@/components/landing/proof-strip'
import { SituationDeck } from '@/components/landing/situation-deck'

// Keep both the bar and the full contact panel inside the demo.
function Preview({ children, wide }: { children: ReactNode; wide: boolean }) {
  const [message, setMessage] = useState('')

  function previewAction(event: MouseEvent<HTMLDivElement>) {
    const link = event.target instanceof Element ? event.target.closest('a') : null
    if (!link) return
    event.preventDefault()
    const phone = link.protocol === 'tel:'
    const english = link.closest<HTMLElement>('[lang]')?.lang === 'en'
    if (english) setMessage(phone ? 'Call selected' : 'WhatsApp selected')
    else setMessage(phone ? 'Выбран звонок' : 'Выбран WhatsApp')
  }

  return (
    <div className="-mx-5 -mt-5 sm:mx-0 sm:mt-0" onClickCapture={previewAction} onAuxClickCapture={previewAction}>
      <div className={wide ? 'mx-auto max-w-6xl' : 'mx-auto max-w-[390px]'}>
        {children}
        <p role="status" className="mt-3 text-center text-base text-foreground">{message}</p>
      </div>
    </div>
  )
}

function ScrollingExample({ whatsAppNumber, phoneNumber }: ComponentProps<typeof MobileContactBar>) {
  const [contactSection, setContactSection] = useState<HTMLElement | null>(null)
  const numbers = { whatsAppNumber, phoneNumber }
  return (
    <div
      lang="ru"
      role="region"
      aria-label="Прокрутка страницы"
      className="h-[min(100dvh,42rem)] scroll-pb-(--contact-bar-clearance) overflow-y-auto overscroll-contain"
    >
      <ProofStrip lang="ru" />
      <SituationDeck lang="ru" />
      <div ref={setContactSection} className="p-5">
        <ContactPanel {...numbers} />
      </div>
      <MobileContactBar {...numbers} contactSection={contactSection} />
    </div>
  )
}

const meta = {
  title: 'Landing/MobileContactBar',
  component: MobileContactBar,
  decorators: [
    (Story, { parameters }) => <Preview wide={!!parameters.wide}><Story /></Preview>,
  ],
  args: { lang: 'ru', whatsAppNumber: '+12025550110', phoneNumber: '+12025550111' },
  argTypes: {
    lang: { options: ['ru', 'en'], control: 'inline-radio' },
    contactSection: { control: false, table: { disable: true } },
  },
  render: (args) => (
    <>
      <ProofStrip lang={args.lang ?? 'ru'} />
      <MobileContactBar {...args} />
    </>
  ),
} satisfies Meta<typeof MobileContactBar>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  name: 'На телефоне · RU / EN',
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    const lang = args.lang ?? 'ru'
    return (
      <>
        <ProofStrip lang={lang} />
        <MobileContactBar {...args} />
        <div className="mt-5 flex justify-center">
          <LanguageSwitcher value={lang} onValueChange={(value) => updateArgs({ lang: value })} />
        </div>
      </>
    )
  },
}

export const OnScroll: Story = {
  name: 'При прокрутке',
  parameters: { controls: { exclude: ['lang'] } },
  render: (args) => <ScrollingExample {...args} />,
}

export const NearContacts: Story = {
  ...OnScroll,
  name: 'Скрыта у контактов',
  play: async ({ canvas }) => {
    const page = canvas.getByRole('region', { name: 'Прокрутка страницы' })
    const bar = canvas.getByRole('navigation', { name: 'Быстрая связь' })
    page.scrollTop = page.scrollHeight
    await waitFor(() => expect(bar).not.toBeInTheDocument())
    await expect(canvas.getByRole('link', { name: 'Написать в WhatsApp' })).toBeVisible()
  },
}

export const ChatOnly: Story = { name: 'Только WhatsApp', args: { phoneNumber: '' } }
export const PhoneOnly: Story = { name: 'Только звонок', args: { whatsAppNumber: '' } }

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const chat = canvas.getByRole('link', { name: 'WhatsApp' })
    const call = canvas.getByRole('link', { name: 'Позвонить' })
    await expect(chat).toHaveAttribute('href', 'https://wa.me/12025550110')
    await expect(call).toHaveAttribute('href', 'tel:+12025550111')
    chat.focus()
    await userEvent.tab()
    await expect(call).toHaveFocus()
  },
}

export const Responsive: Story = {
  name: 'Скрыта на широком экране',
  parameters: { wide: true },
}
