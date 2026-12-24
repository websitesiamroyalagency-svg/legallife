import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { officeNumbers } from '@/components/landing/contact-links'
import { ContactPanel } from '@/components/landing/contact-panel'

import { LandingPreview } from './landing-preview'

const meta = {
  title: 'Landing/ContactPanel',
  component: ContactPanel,
  parameters: { paper: true },
  args: { lang: 'ru', tone: 'pine', ...officeNumbers },
  argTypes: {
    lang: { control: 'inline-radio', options: ['ru', 'en'] },
    tone: { name: 'Фон', control: 'inline-radio', options: ['pine', 'sage'] },
    id: { table: { disable: true } },
  },
  render: (args, { parameters }) => (
    <LandingPreview lang={args.lang ?? 'ru'} wide={!!parameters.wide}>
      <ContactPanel {...args} />
    </LandingPreview>
  ),
} satisfies Meta<typeof ContactPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = { name: 'На телефоне · хвоя' }
export const Sage: Story = { name: 'На телефоне · шалфей', args: { tone: 'sage' } }
export const English: Story = { name: 'English', args: { lang: 'en' } }
export const BothChannels: Story = { name: 'Адаптивная ширина', parameters: { wide: true } }

export const ChatOnly: Story = {
  name: 'Только WhatsApp',
  args: { phoneNumber: '' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute('href', 'https://wa.me/66929030913')
  },
}

export const PhoneOnly: Story = {
  name: 'Только звонок',
  args: { whatsAppNumber: '' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute('href', 'tel:+66929030913')
  },
}

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const [chat, call] = canvas.getAllByRole('link')
    await userEvent.tab()
    await expect(chat).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('WhatsApp')
    await userEvent.tab()
    await expect(call).toHaveFocus()
  },
}
