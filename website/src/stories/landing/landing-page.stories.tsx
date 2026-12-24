import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, waitFor } from 'storybook/test'

import { FeedbackSlots } from '@/components/landing/feedback-slots'
import { LandingPage } from '@/components/landing/landing-page'

import { LandingPreview } from './landing-preview'

type PreviewArgs = {
  lang: 'ru' | 'en'
  showFeedbackSlots: boolean
}

const meta = {
  title: 'Landing/LandingPage',
  parameters: { paper: true },
  args: { lang: 'ru', showFeedbackSlots: false },
  argTypes: {
    lang: { control: 'inline-radio', options: ['ru', 'en'] },
    showFeedbackSlots: { name: 'Места для отзывов', control: 'boolean' },
  },
  render: function Render({ lang, showFeedbackSlots }, { id, parameters }) {
    const [, updateArgs] = useArgs()
    return (
      <LandingPreview lang={lang} wide={!!parameters.wide}>
        <LandingPage
          lang={lang}
          idPrefix={`${id}-`}
          onLanguageChange={(lang) => updateArgs({ lang })}
          feedback={showFeedbackSlots && <FeedbackSlots lang={lang} />}
        />
      </LandingPreview>
    )
  },
} satisfies Meta<PreviewArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = { name: 'Вся страница · Фирменные весы · RU / EN' }
export const Wide: Story = { name: 'Адаптивная ширина', parameters: { wide: true } }
export const English: Story = { name: 'English', args: { lang: 'en' } }
export const FeedbackLayout: Story = {
  name: 'Макет с двумя местами для отзывов',
  args: { showFeedbackSlots: true },
}

export const WithoutFeedback: Story = {
  name: 'Без раздела отзывов',
  args: { showFeedbackSlots: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Меню' }))
    await expect(canvas.queryByRole('link', { name: 'Отзывы' })).not.toBeInTheDocument()
    await expect(canvas.queryByRole('heading', { name: 'Отзывы' })).not.toBeInTheDocument()
  },
}

export const Contact: Story = {
  name: 'Переход к обращению',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'Обсудить ситуацию' }))
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Обсудить ситуацию' })).toHaveFocus())
    await waitFor(() => expect(canvas.queryByRole('navigation', { name: 'Быстрая связь' })).not.toBeInTheDocument(), { timeout: 3000 })
    await expect(canvas.getByRole('link', { name: 'Написать в WhatsApp' })).toHaveAttribute('href', 'https://wa.me/66929030913')
  },
}
