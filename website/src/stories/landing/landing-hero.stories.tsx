import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'
import { useArgs } from 'storybook/preview-api'
import { expect } from 'storybook/test'

import { heroCopy, prefixLinks } from '@/components/landing/landing-content'
import { LandingHero } from '@/components/landing/landing-hero'
import { LanguageSwitcher } from '@/components/landing/language-switcher'
import { ProofStrip } from '@/components/landing/proof-strip'
import { SiteNavigation } from '@/components/landing/site-navigation'

import { PreviewTargets } from './landing-preview'

const { ru: russian, en: english } = heroCopy

function HeroPreview({ storyId, withMenu, ...args }: ComponentProps<typeof LandingHero> & { storyId: string; withMenu?: boolean }) {
  const actions = prefixLinks(args.actions, `${storyId}-`)
  const items = withMenu ? [
    ...actions.slice(1),
    { href: `#${storyId}-feedback` as const, label: args.lang === 'ru' ? 'Отзывы' : 'Feedback' },
    actions[0],
  ] : actions

  return (
    <div lang={args.lang} className="mx-auto max-w-6xl">
      {withMenu && <SiteNavigation items={items} lang={args.lang} languageSwitcher={args.languageSwitcher} />}
      <LandingHero {...args} actions={actions} showBrand={withMenu ? false : args.showBrand} languageSwitcher={withMenu ? undefined : args.languageSwitcher} />
      <PreviewTargets items={items} className="mt-6" />
      {withMenu && args.backdrop !== 'scales' && <ProofStrip lang={args.lang} />}
    </div>
  )
}

const meta = {
  title: 'Landing/LandingHero',
  component: LandingHero,
  parameters: { paper: true },
  args: russian,
  render: (args, { id }) => <HeroPreview {...args} storyId={id} />,
} satisfies Meta<typeof LandingHero>

export default meta
type Story = StoryObj<typeof meta>

const withNavigation: Story = {
  parameters: { controls: { include: ['lang', 'backdrop'] } },
  render: function Render({ lang, backdrop }, { id, parameters }) {
    const [, updateArgs] = useArgs()
    return (
      <div className={parameters.wide ? 'mx-auto max-w-6xl' : 'mx-auto max-w-[390px]'}>
        {parameters.compare && (
          <fieldset lang="ru" className="grid grid-cols-2 gap-1 bg-(--surface-sage) p-2">
            <legend className="sr-only">Фон первого экрана</legend>
            {(['sage', 'architecture'] as const).map((surface) => (
              <label key={surface} className="relative">
                <input
                  className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                  type="radio"
                  name={id}
                  checked={backdrop === surface}
                  onChange={() => updateArgs({ backdrop: surface })}
                />
                <span className="pointer-events-none flex min-h-(--control-height) items-center justify-center rounded-md font-medium peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-solid peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                  {surface === 'sage' ? 'Шалфей' : 'Архитектура'}
                </span>
              </label>
            ))}
          </fieldset>
        )}
        <HeroPreview
          {...(lang === 'en' ? english : russian)}
          withMenu
          storyId={id}
          backdrop={backdrop}
          languageSwitcher={<LanguageSwitcher inline value={lang} onValueChange={(lang) => updateArgs({ lang })} />}
        />
      </div>
    )
  },
}

export const Scales: Story = {
  ...withNavigation,
  name: 'Фирменные весы · RU / EN',
  args: { backdrop: 'scales' },
}

export const Compare: Story = {
  ...withNavigation,
  name: 'Сравнить два фона',
  args: { backdrop: 'sage' },
  parameters: { ...withNavigation.parameters, compare: true },
}

export const Sage: Story = {
  ...withNavigation,
  name: 'Меню и первый экран · Шалфей',
  args: { backdrop: 'sage' },
}

export const Architecture: Story = {
  ...withNavigation,
  name: 'Меню и первый экран · Архитектура',
  args: { backdrop: 'architecture' },
}

export const Wide: Story = {
  ...withNavigation,
  name: 'Меню и первый экран · Адаптивная ширина',
  args: { backdrop: 'sage' },
  parameters: { ...withNavigation.parameters, wide: true },
}

export const Mobile: Story = {
  name: 'На телефоне · RU / EN',
  decorators: [(Story) => <div className="mx-auto max-w-sm"><Story /></div>],
  parameters: { controls: { include: ['lang'] } },
  render: function Render({ lang }, { id }) {
    const [, updateArgs] = useArgs()
    return (
      <HeroPreview
        {...(lang === 'en' ? english : russian)}
        storyId={id}
        languageSwitcher={<LanguageSwitcher value={lang} onValueChange={(lang) => updateArgs({ lang })} />}
      />
    )
  },
}

export const Responsive: Story = { name: 'Адаптивный экран' }
export const English: Story = { name: 'English', args: english }
export const SingleAction: Story = {
  name: 'Только обращение',
  args: { actions: [russian.actions[0]] },
}

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('link', { name: 'Обсудить ситуацию' })
    await userEvent.tab()
    await expect(first).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Наши направления' })).toHaveFocus()
  },
}
