import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen } from 'storybook/test'

import { messageTopics, processSteps, situations } from '@/components/landing/landing-content'
import { ProcessSteps } from '@/components/landing/process-steps'

import { LandingPreview } from './landing-preview'

const meta = {
  title: 'Landing/ProcessSteps',
  component: ProcessSteps,
  parameters: { paper: true },
  args: { lang: 'ru', steps: processSteps.ru, topic: 1 },
  argTypes: { topic: { control: 'inline-radio', options: messageTopics('ru').map((_, i) => i) } },
  render: (args, { parameters }) => (
    <LandingPreview lang={args.lang ?? 'ru'} wide={!!parameters.wide}>
      <ProcessSteps {...args} />
    </LandingPreview>
  ),
} satisfies Meta<typeof ProcessSteps>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = { name: 'На телефоне' }
export const English: Story = { name: 'English', args: { lang: 'en', steps: processSteps.en } }
export const Wide: Story = { name: 'Адаптивная ширина', parameters: { wide: true } }

export const Example: Story = {
  name: 'Пример сообщения',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Пример первого сообщения' }))
    await expect(await screen.findByRole('dialog')).toHaveTextContent(situations.ru[1].message)
    await userEvent.selectOptions(screen.getByRole('combobox'), '2')
    await expect(screen.getByRole('dialog')).toHaveTextContent(situations.ru[2].message)
  },
}

export const TitlesOnly: Story = {
  name: 'Только названия',
  args: { steps: processSteps.ru.map(({ id, title }) => ({ id, title })) },
}

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button')).toHaveFocus()
  },
}
