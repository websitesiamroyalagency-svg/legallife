import type { Meta, StoryObj } from '@storybook/react-vite'

import { SituationCard } from '@/components/landing/situation-card'

import { StatePreview } from '../state-preview'

const meta = {
  args: {
    children: <p>Дополнительный контекст ситуации.</p>,
    description: 'Краткое пояснение без персональных данных и юридических обещаний.',
    title: 'Нужно понять возможный порядок действий',
  },
  component: SituationCard,
  title: 'Landing/SituationCard',
} satisfies Meta<typeof SituationCard>

export default meta
type Story = StoryObj<typeof meta>

function SituationDetails() {
  return (
    <dl className="grid gap-5">
      <div className="grid gap-1">
        <dt className="font-medium text-foreground">Контекст</dt>
        <dd className="text-muted-foreground">Основные обстоятельства без личных данных.</dd>
      </div>
      <div className="grid gap-1 border-t border-border pt-5">
        <dt className="font-medium text-foreground">Материалы</dt>
        <dd className="text-muted-foreground">Перечень доступных документов и вопросов.</dd>
      </div>
    </dl>
  )
}

function ExampleSituation({
  open = false,
  tone = 'default',
}: {
  open?: boolean
  tone?: 'accent' | 'default'
}) {
  return (
    <SituationCard
      description="Краткое пояснение без персональных данных и юридических обещаний."
      open={open}
      title="Нужно понять возможный порядок действий"
      tone={tone}
    >
      <SituationDetails />
    </SituationCard>
  )
}

export const Variants: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-5xl gap-5 py-4 md:grid-cols-2">
      <ExampleSituation />
      <ExampleSituation tone="accent" />
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-6xl gap-5 py-4 md:grid-cols-2 xl:grid-cols-4">
      <StatePreview label="Closed"><ExampleSituation /></StatePreview>
      <StatePreview label="Hover" state="hover"><ExampleSituation /></StatePreview>
      <StatePreview label="Focus visible" state="focus"><ExampleSituation /></StatePreview>
      <StatePreview label="Open"><ExampleSituation open tone="accent" /></StatePreview>
    </div>
  ),
}

export const MobileStack: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-[390px] gap-4 py-4">
      <SituationCard
        description="Краткое пояснение остаётся видимым до раскрытия."
        title="Вопрос затрагивает несколько обстоятельств"
      >
        <SituationDetails />
      </SituationCard>
      <SituationCard
        description="Открытое состояние показывает дополнительную структуру."
        open
        title="Нужно собрать контекст в одном месте"
        tone="accent"
      >
        <SituationDetails />
      </SituationCard>
    </div>
  ),
}
