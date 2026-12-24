import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { expect } from 'storybook/test'

import { LanguageSwitcher } from '@/components/landing/language-switcher'
import { SituationDeck } from '@/components/landing/situation-deck'

import { SectionPreview } from './landing-preview'

const meta = {
  title: 'Landing/SituationDeck',
  component: SituationDeck,
  args: { lang: 'ru', initialIndex: 0, reducedMotion: false },
  argTypes: {
    initialIndex: { control: 'inline-radio', options: [0, 1, 2] },
  },
  decorators: [SectionPreview],
} satisfies Meta<typeof SituationDeck>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  name: 'На телефоне · RU / EN',
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <>
        <SituationDeck {...args} />
        <div className="mt-5 flex justify-center">
          <LanguageSwitcher value={args.lang} onValueChange={(lang) => updateArgs({ lang })} />
        </div>
      </>
    )
  },
}

export const Middle: Story = {
  name: 'Вторая · Спор партнёров',
  args: { initialIndex: 1 },
}

export const Last: Story = {
  name: 'Третья · Покупка квартиры',
  args: { initialIndex: 2 },
}

export const Responsive: Story = {
  name: 'Адаптивная ширина',
  parameters: { wide: true },
}

export const English: Story = {
  name: 'English',
  args: { lang: 'en' },
}

export const ReducedMotion: Story = {
  name: 'Без анимации',
  args: { reducedMotion: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Предыдущая ситуация' }))
    await expect(canvas.getByRole('heading', { level: 3 })).toHaveTextContent('Покупка квартиры')
    await userEvent.click(canvas.getByRole('button', { name: 'Следующая ситуация' }))
    await expect(canvas.getByRole('heading', { level: 3 })).toHaveTextContent('Покупка бизнеса')
  },
}

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const previous = canvas.getByRole('button', { name: 'Предыдущая ситуация' })
    const next = canvas.getByRole('button', { name: 'Следующая ситуация' })
    previous.focus()
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('heading', { level: 3 })).toHaveTextContent('Спор партнёров')
    await expect(next).toHaveFocus()
  },
}
