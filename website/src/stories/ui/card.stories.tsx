import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardLink,
  CardTitle,
} from '@/components/ui/card'

import { StatePreview } from '../state-preview'

const meta = {
  component: Card,
  title: 'Design System/Card',
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

function ExampleCard({ accent = false }: { accent?: boolean }) {
  return (
    <Card variant={accent ? 'accent' : 'default'}>
      <CardHeader>
        <p className="text-sm font-medium tracking-[0.12em] text-primary uppercase">Ситуация</p>
        <CardTitle>Вопрос требует деликатного подхода</CardTitle>
        <CardDescription>Краткое описание задачи без персональных данных.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-base leading-7">
          Структура карточки помогает отделить контекст от следующего действия.
        </p>
      </CardContent>
    </Card>
  )
}

function InteractiveCard() {
  return (
    <CardLink href="#card-preview" variant="accent">
      <CardHeader>
        <p className="text-sm font-medium tracking-[0.12em] text-primary uppercase">
          Конфиденциальный формат
        </p>
        <CardTitle>Открыть описание ситуации</CardTitle>
        <CardDescription>
          Интерактивная карточка имеет видимый hover и клавиатурный focus.
        </CardDescription>
      </CardHeader>
      <CardFooter divided>
        <span className="text-base font-medium">Подробнее</span>
      </CardFooter>
    </CardLink>
  )
}

export const Surfaces: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-4xl gap-5 py-4 md:grid-cols-2">
      <ExampleCard />
      <ExampleCard accent />
    </div>
  ),
}

export const InteractiveStates: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-5xl gap-5 py-4 md:grid-cols-2 xl:grid-cols-4">
      <StatePreview label="Default"><InteractiveCard /></StatePreview>
      <StatePreview label="Hover" state="hover"><InteractiveCard /></StatePreview>
      <StatePreview label="Focus visible" state="focus"><InteractiveCard /></StatePreview>
      <StatePreview label="Pressed" state="pressed"><InteractiveCard /></StatePreview>
    </div>
  ),
}

export const MobileStack: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-[390px] gap-4 py-4">
      <Card size="sm">
        <CardHeader>
          <p className="text-sm font-medium tracking-[0.12em] text-primary uppercase">Ситуация</p>
          <CardTitle>Краткий нейтральный заголовок</CardTitle>
          <CardDescription>
            Пояснение помещается в две–три строки и остаётся читаемым на телефоне.
          </CardDescription>
        </CardHeader>
      </Card>
      <InteractiveCard />
    </div>
  ),
}
