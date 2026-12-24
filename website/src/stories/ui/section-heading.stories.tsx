import type { Meta, StoryObj } from '@storybook/react-vite'

import { SectionHeading } from '@/components/ui/section-heading'

const meta = {
  args: {
    title: 'Заголовок секции',
  },
  component: SectionHeading,
  title: 'Design System/SectionHeading',
} satisfies Meta<typeof SectionHeading>

export default meta
type Story = StoryObj<typeof meta>

export const Alignments: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-6xl gap-16 py-4">
      <SectionHeading
        description="Этот текст будет заменён согласованным описанием после утверждения структуры лендинга."
        eyebrow="Ситуации"
        title="Когда вопрос требует деликатного подхода"
      />
      <SectionHeading
        align="center"
        description="Центрированный вариант подходит для коротких самостоятельных разделов."
        eyebrow="Обратная связь"
        title="Несколько слов о взаимодействии"
      />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-6xl gap-16 py-4">
      <SectionHeading
        eyebrow="Compact"
        size="compact"
        title="Короткий заголовок внутри плотной секции"
      />
      <SectionHeading
        description="Основной размер используется для большинства содержательных блоков лендинга."
        eyebrow="Default"
        title="Заголовок связывает раздел с задачей посетителя"
      />
      <SectionHeading
        description="Display предназначен только для первого экрана или редкого смыслового акцента."
        eyebrow="Display"
        level={1}
        size="display"
        title="Конфиденциальный разговор начинается с ясного первого шага"
      />
    </div>
  ),
}

export const ContentStates: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-6xl gap-14 py-4 md:grid-cols-2">
      <SectionHeading
        description="Полное состояние содержит все три уровня текста."
        eyebrow="Полный состав"
        size="compact"
        title="Eyebrow, заголовок и пояснение"
      />
      <SectionHeading
        eyebrow="Без описания"
        size="compact"
        title="Компонент не оставляет пустого отступа"
      />
      <SectionHeading
        description="Заголовок может использоваться самостоятельно, если контекст уже понятен."
        size="compact"
        title="Только заголовок и пояснение"
      />
      <SectionHeading size="compact" title="Только заголовок" />
    </div>
  ),
}

export const MobileWrap: Story = {
  render: () => (
    <div className="mx-auto w-full max-w-[390px] py-4">
      <SectionHeading
        description="Длина строки ограничена, переносы остаются спокойными, а основной текст не становится мельче 16 px."
        eyebrow="Мобильный формат"
        title="Вопросы, где важно сохранить конфиденциальность и не торопиться с решением"
      />
    </div>
  ),
}
