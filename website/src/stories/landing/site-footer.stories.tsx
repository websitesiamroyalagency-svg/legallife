import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { expect } from 'storybook/test'

import { officeNumbers } from '@/components/landing/contact-links'
import { ContactPanel } from '@/components/landing/contact-panel'
import { LanguageSwitcher } from '@/components/landing/language-switcher'
import { SiteFooter } from '@/components/landing/site-footer'

import { LandingPreview } from './landing-preview'

const meta = {
  title: 'Landing/SiteFooter',
  component: SiteFooter,
  parameters: { paper: true, controls: { exclude: ['topHref'] } },
  args: { lang: 'ru', compact: false },
  argTypes: {
    lang: { control: 'inline-radio', options: ['ru', 'en'] },
    compact: { name: 'Без повтора контактов', control: 'boolean' },
  },
  render: function Render(args, { id, parameters }) {
    const [, updateArgs] = useArgs()
    const top = `${id}-top`
    return (
      <LandingPreview lang={args.lang} wide={!!parameters.wide}>
        <div id={top} tabIndex={-1} className="mx-auto max-w-6xl">
          {parameters.withContact && <ContactPanel lang={args.lang} tone="pine" {...officeNumbers} />}
          <SiteFooter {...args} topHref={`#${top}`} />
        </div>
        {parameters.switcher && (
          <div className="mt-5 flex justify-center">
            <LanguageSwitcher value={args.lang} onValueChange={(lang) => updateArgs({ lang })} />
          </div>
        )}
      </LandingPreview>
    )
  },
} satisfies Meta<typeof SiteFooter>

export default meta
type Story = StoryObj<typeof meta>

export const Transition: Story = {
  name: 'Обращение и подвал · хвоя',
  parameters: { withContact: true },
  play: async ({ canvas, args }) => {
    const footer = canvas.getByRole('contentinfo')
    const top = canvas.getByRole('link', { name: args.lang === 'ru' ? 'Наверх' : 'Back to top' })
    await expect(footer).toContainElement(top)
    if (args.compact) return
    const number = canvas.getByRole('link', { name: /\+66/ })
    const call = canvas.getByRole('link', { name: args.lang === 'ru' ? 'Позвонить' : 'Call' })
    await expect(number).toHaveAttribute('href', call.getAttribute('href'))
    const office = canvas.getByRole('link', { name: /318 Moo 12/ })
    await expect(office.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\?cid=/)
  },
}

export const Mobile: Story = {
  name: 'На телефоне · RU / EN',
  parameters: { switcher: true },
}

export const Responsive: Story = {
  name: 'Адаптивная ширина',
  parameters: { wide: true, withContact: true },
}

export const Compact: Story = {
  name: 'Без повтора контактов',
  args: { compact: true },
  parameters: { withContact: true },
}

export const English: Story = {
  name: 'English',
  args: { lang: 'en' },
  parameters: { withContact: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('contentinfo')).toHaveAttribute('lang', 'en')
    await expect(canvas.getByRole('link', { name: 'Privacy notice' })).toHaveAttribute('href', 'https://legallife.info/en/privacy.html')
    await expect(canvas.getByRole('link', { name: 'Cookie policy' })).toHaveAttribute('href', 'https://legallife.info/en/cookies.html')
  },
}

export const KeyboardFocus: Story = {
  name: 'Фокус и выбор с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Наверх' })).toHaveFocus()
    await userEvent.tab()
    const phone = canvas.getByRole('link', { name: /\+66/ })
    await expect(phone).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent(phone.innerText)
  },
}
