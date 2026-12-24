import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn } from 'storybook/test'

import { LanguageSwitcher } from '@/components/landing/language-switcher'
import { Card, CardContent } from '@/components/ui/card'
import { SectionHeading } from '@/components/ui/section-heading'

const copy = {
  ru: {
    title: 'Проверка компаний',
    description: 'Проверка документов и рисков тайской компании перед покупкой бизнеса или вложением средств.',
  },
  en: {
    title: 'Company due diligence',
    description: 'A review of a Thai company’s documents and risks before buying or investing in the business.',
  },
}

const meta = {
  title: 'Landing/LanguageSwitcher',
  component: LanguageSwitcher,
  args: { value: 'ru', format: 'short', onValueChange: fn() },
  argTypes: {
    value: { options: ['ru', 'en'], control: 'inline-radio' },
    format: { options: ['short', 'full'], control: 'inline-radio' },
  },
  render: function Render({ value, format, onValueChange }) {
    const [, updateArgs] = useArgs()
    return (
      <Card lang={value} className="mx-auto w-full max-w-xl">
        <CardContent className="gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <span className="font-heading text-2xl font-semibold tracking-tight">LegalLife</span>
            <LanguageSwitcher
              value={value}
              format={format}
              onValueChange={(language) => {
                updateArgs({ value: language })
                onValueChange(language)
              }}
            />
          </div>
          <SectionHeading size="compact" {...copy[value]} />
        </CardContent>
      </Card>
    )
  },
} satisfies Meta<typeof LanguageSwitcher>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  name: 'На телефоне · RU / EN',
  decorators: [(Story) => <div className="mx-auto max-w-sm"><Story /></div>],
}

export const English: Story = { name: 'Выбран английский', args: { value: 'en' } }

export const FullNames: Story = { name: 'Полные названия языков', args: { format: 'full' } }

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const russian = canvas.getByRole('link', { name: /Русский/ })
    const english = canvas.getByRole('link', { name: /English/ })
    await userEvent.tab()
    await expect(russian).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(english).toHaveFocus()
    await expect(english).toHaveAttribute('aria-current', 'page')
    await expect(await canvas.findByRole('heading', { name: copy.en.title })).toBeVisible()
  },
}
