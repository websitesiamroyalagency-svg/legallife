import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { practiceAreas } from '@/components/landing/landing-content'
import { PracticeAreas } from '@/components/landing/practice-areas'

import { LandingPreview } from './landing-preview'

const meta = {
  title: 'Landing/PracticeAreas',
  component: PracticeAreas,
  parameters: { paper: true },
  args: { lang: 'ru', areas: practiceAreas.ru },
  render: (args, { parameters }) => (
    <LandingPreview lang={args.lang ?? 'ru'} wide={!!parameters.wide}>
      <PracticeAreas {...args} />
    </LandingPreview>
  ),
} satisfies Meta<typeof PracticeAreas>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = { name: 'На телефоне' }
export const English: Story = { name: 'English', args: { lang: 'en', areas: practiceAreas.en } }
export const Wide: Story = { name: 'Адаптивная ширина', parameters: { wide: true } }

export const Expanded: Story = {
  name: 'Раскрыто направление',
  play: async ({ canvas, userEvent }) => {
    const [first, second] = canvas.getAllByRole('button')
    await userEvent.click(first)
    await userEvent.click(second)
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(practiceAreas.ru[1].description)).toBeVisible()
    second.blur()
  },
}

export const ShortList: Story = {
  name: 'Короткий список',
  args: { areas: practiceAreas.ru.slice(0, 2) },
}

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const [toggle] = canvas.getAllByRole('button')
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard(' ')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toHaveFocus()
  },
}
