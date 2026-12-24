import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { expect } from 'storybook/test'

import { LanguageSwitcher } from '@/components/landing/language-switcher'
import { ProofStrip } from '@/components/landing/proof-strip'

import { SectionPreview } from './landing-preview'

const meta = {
  title: 'Landing/ProofStrip',
  component: ProofStrip,
  args: { lang: 'ru', tone: 'paper', compact: false },
  argTypes: {
    lang: { control: 'inline-radio', options: ['ru', 'en'] },
    tone: { control: 'inline-radio', options: ['paper', 'pine'] },
  },
  decorators: [SectionPreview],
} satisfies Meta<typeof ProofStrip>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  name: 'На телефоне · RU / EN',
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <>
        <ProofStrip {...args} />
        <div className="mt-5 flex justify-center">
          <LanguageSwitcher value={args.lang} onValueChange={(lang) => updateArgs({ lang })} />
        </div>
      </>
    )
  },
}

export const Pine: Story = {
  name: 'На хвойном фоне',
  args: { tone: 'pine' },
}

export const Responsive: Story = {
  name: 'Адаптивная ширина',
  parameters: { wide: true },
}

export const Compact: Story = {
  name: 'Кратко · без пояснений',
  args: { compact: true },
}

export const English: Story = {
  name: 'English',
  args: { lang: 'en' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'About LegalLife' })).toHaveAttribute('lang', 'en')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await expect(canvas.getByText('Pattaya office')).toBeVisible()
  },
}
