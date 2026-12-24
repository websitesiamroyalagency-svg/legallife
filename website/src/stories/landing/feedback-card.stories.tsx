import type { Meta, StoryObj } from '@storybook/react-vite'

import { FeedbackCard } from '@/components/landing/feedback-card'
import { FeedbackSlots } from '@/components/landing/feedback-slots'

const pendingQuote = 'Здесь появится текст отзыва.'

const meta = {
  args: {
    quote: pendingQuote,
  },
  component: FeedbackCard,
  title: 'Landing/FeedbackCard',
} satisfies Meta<typeof FeedbackCard>

export default meta
type Story = StoryObj<typeof meta>

export const Variants: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-6xl gap-5 py-4 lg:grid-cols-3">
      <FeedbackCard quote={pendingQuote} />
      <FeedbackCard quote={pendingQuote} tone="accent" />
      <FeedbackCard quote={pendingQuote} size="compact" />
    </div>
  ),
}

export const ContentStates: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-6xl gap-5 py-4 lg:grid-cols-3">
      <FeedbackCard placeholder quote={pendingQuote} />
      <FeedbackCard quote={pendingQuote} tone="accent" />
      <FeedbackCard
        quote="Здесь появится развёрнутый отзыв. После согласования с автором в карточке можно будет прочитать его целиком."
      />
    </div>
  ),
}

export const MobileSlots: Story = {
  name: 'Три места для отзывов',
  parameters: { paper: true },
  render: () => (
    <div className="mx-auto grid w-full max-w-[390px] gap-5 p-5">
      <FeedbackSlots lang="ru" lines={[4, 6, 3]} />
    </div>
  ),
}

export const Paper: Story = {
  name: 'Светлая карточка · свой текст',
  parameters: { paper: true },
  args: { tone: 'paper', quote: '' },
  argTypes: { quote: { name: 'Текст отзыва', control: 'text' } },
  render: ({ quote, size }) => (
    <div className="mx-auto max-w-[390px] p-5">
      {typeof quote === 'string' && quote.trim()
        ? <FeedbackCard tone="paper" size={size} quote={quote} />
        : <FeedbackSlots lang="ru" lines={[4]} />}
    </div>
  ),
}
