import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { aboutCopy, prefixLinks } from '@/components/landing/landing-content'
import { SiteNavigation } from '@/components/landing/site-navigation'

import { PreviewTargets } from './landing-preview'

const mobile: Decorator = (Story) => <div className="mx-auto max-w-sm"><Story /></div>

const meta = {
  title: 'Landing/SiteNavigation',
  component: SiteNavigation,
  parameters: { paper: true },
  args: {
    items: [
      { href: '#practice', label: 'Наши направления' },
      { href: '#process', label: 'Как мы работаем' },
      { href: '#about', label: aboutCopy.ru.title },
      { href: '#feedback', label: 'Отзывы' },
      { href: '#contact', label: 'Обсудить ситуацию' },
    ],
  },
  render: ({ items, lang }, { id }) => {
    const links = prefixLinks(items, `${id}-`)
    return (
      <div className="mx-auto max-w-6xl">
        <SiteNavigation items={links} lang={lang} />
        <PreviewTargets items={links} className="mt-8" />
      </div>
    )
  },
} satisfies Meta<typeof SiteNavigation>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = { name: 'На телефоне', decorators: [mobile] }

export const MobileOpen: Story = {
  name: 'Раскрытое меню',
  decorators: [mobile],
  play: async ({ canvas }) => {
    const menu = canvas.getByRole('button', { name: 'Меню' })
    await userEvent.click(menu)
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    menu.blur()
  },
}

export const CurrentSection: Story = {
  name: 'Выбранный раздел',
  decorators: [mobile],
  play: async ({ canvas }) => {
    const menu = canvas.getByRole('button', { name: 'Меню' })
    await userEvent.click(menu)
    const link = canvas.getByRole('link', { name: 'Как мы работаем' })
    await userEvent.click(link)
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(await canvas.findByRole('heading', { name: 'Как мы работаем' })).toBeVisible()
    await userEvent.click(menu)
    await expect(link).toHaveAttribute('aria-current', 'location')
    menu.blur()
  },
}

export const KeyboardFocus: Story = {
  name: 'Фокус с клавиатуры',
  decorators: [mobile],
  play: async ({ canvas }) => {
    const menu = canvas.getByRole('button', { name: 'Меню' })
    menu.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Наши направления' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(menu).toHaveFocus()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  },
}

export const Responsive: Story = { name: 'Адаптивная навигация' }
