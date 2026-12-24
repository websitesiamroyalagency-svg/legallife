import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'

import { officeNumbers } from '@/components/landing/contact-links'
import { FeedbackSection } from '@/components/landing/feedback-section'
import { FeedbackSlots } from '@/components/landing/feedback-slots'
import { feedbackCopy } from '@/components/landing/landing-content'
import { MobileContactBar } from '@/components/landing/mobile-contact-bar'

import { LandingPreview } from './landing-preview'

type PreviewArgs = {
  lang: 'ru' | 'en'
  firstLines: number
  secondLines: number
  thirdSlot: boolean
}

const lineCount = { type: 'range', min: 2, max: 9, step: 1 } as const

const meta = {
  title: 'Landing/FeedbackSection',
  parameters: { paper: true },
  args: { lang: 'ru', firstLines: 4, secondLines: 6, thirdSlot: false },
  argTypes: {
    lang: { control: 'inline-radio', options: ['ru', 'en'] },
    firstLines: { name: 'Строк в первом отзыве', control: lineCount },
    secondLines: { name: 'Строк во втором отзыве', control: lineCount },
    thirdSlot: { name: 'Третий отзыв', control: 'boolean' },
  },
  render: ({ lang, firstLines, secondLines, thirdSlot }, { parameters }) => (
    <LandingPreview lang={lang} wide={!!parameters.wide}>
      <FeedbackSection lang={lang}>
        <FeedbackSlots lang={lang} lines={thirdSlot ? [firstLines, secondLines, 5] : [firstLines, secondLines]} />
      </FeedbackSection>
      <MobileContactBar lang={lang} {...officeNumbers} />
    </LandingPreview>
  ),
} satisfies Meta<PreviewArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  name: 'На телефоне · два отзыва',
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole('button', { name: feedbackCopy[args.lang].privacy })).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.getAllByRole('article')).toHaveLength(args.thirdSlot ? 3 : 2)
    await expect(canvas.queryByRole('blockquote')).not.toBeInTheDocument()
  },
}

export const Expanded: Story = {
  name: 'Конфиденциальность · раскрыто',
  play: async ({ canvas, userEvent, args }) => {
    const { privacy, details } = feedbackCopy[args.lang]
    const toggle = canvas.getByRole('button', { name: privacy })
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(details)).toBeVisible())
    toggle.blur()
  },
}

export const KeyboardFocus: Story = {
  name: 'Управление с клавиатуры',
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole('button', { name: feedbackCopy[args.lang].privacy })
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard(' ')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toHaveFocus()
  },
}

export const English: Story = { name: 'English', args: { lang: 'en' } }
export const Wide: Story = {
  name: 'Адаптивная ширина · три отзыва',
  args: { thirdSlot: true },
  parameters: { wide: true },
}
