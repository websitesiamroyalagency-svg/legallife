import type { Meta, StoryObj } from '@storybook/react-vite'
import { LockKeyholeIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { Button, IconButton } from '@/components/ui/button'

import { StatePreview } from '../state-preview'

const meta = {
  component: Button,
  title: 'Design System/Button',
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

function StorySection({
  children,
  description,
  title,
}: {
  children: React.ReactNode
  description: string
  title: string
}) {
  return (
    <section className="grid gap-5 border-b border-border pb-8 last:border-0 last:pb-0">
      <div className="grid gap-1">
        <h2 className="font-heading text-xl font-medium">{title}</h2>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

function ButtonGallery({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>
}

export const Variants: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-4xl gap-8 py-4">
      <StorySection
        description="The three landing actions share one signature outline, depth and accent glow so the interface stays calm and immediately actionable."
        title="Unified landing actions"
      >
        <ButtonGallery>
          <Button>Обсудить ситуацию</Button>
          <Button>Наши направления</Button>
          <Button>Как мы работаем</Button>
        </ButtonGallery>
      </StorySection>

      <StorySection
        description="The default size meets the mobile touch target. Compact sizes are only for secondary controls."
        title="Sizes"
      >
        <ButtonGallery>
          <Button size="sm">Compact</Button>
          <Button>Default</Button>
          <Button size="lg">Large action</Button>
        </ButtonGallery>
      </StorySection>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-4xl gap-8 py-4">
      <StorySection
        description="The preview pins visual states to the same semantic tokens used by the interactive component."
        title="Primary states"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StatePreview label="Default"><Button>Продолжить</Button></StatePreview>
          <StatePreview label="Hover" state="hover"><Button>Продолжить</Button></StatePreview>
          <StatePreview label="Pressed" state="pressed"><Button>Продолжить</Button></StatePreview>
          <StatePreview label="Focus visible" state="focus"><Button>Продолжить</Button></StatePreview>
          <StatePreview label="Disabled"><Button disabled>Продолжить</Button></StatePreview>
          <StatePreview label="Loading"><Button loading>Подготавливаем</Button></StatePreview>
        </div>
      </StorySection>
    </div>
  ),
}

export const IconButtons: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-4xl gap-8 py-4">
      <StorySection
        description="Every icon-only action requires an accessible label and uses the same 48 px default target."
        title="Icon actions"
      >
        <ButtonGallery>
          <IconButton label="Написать в WhatsApp"><MessageCircleIcon /></IconButton>
          <IconButton label="Позвонить" variant="outline"><PhoneIcon /></IconButton>
          <IconButton label="Конфиденциальность" variant="quiet"><LockKeyholeIcon /></IconButton>
          <IconButton disabled label="Недоступно"><MessageCircleIcon /></IconButton>
          <IconButton label="Загрузка" loading><MessageCircleIcon /></IconButton>
        </ButtonGallery>
      </StorySection>
    </div>
  ),
}

export const MobileActions: Story = {
  render: () => (
    <div className="mx-auto grid w-full max-w-[390px] gap-4 rounded-xl border border-border bg-card p-5">
      <p className="text-sm font-medium tracking-[0.12em] text-muted-foreground uppercase">Private contact</p>
      <h2 className="font-heading text-2xl font-medium">Начнём с конфиденциального разговора</h2>
      <div className="grid gap-3 pt-2">
        <Button className="w-full"><MessageCircleIcon data-icon="inline-start" />Написать в WhatsApp</Button>
        <Button className="w-full" variant="outline"><PhoneIcon data-icon="inline-start" />Позвонить</Button>
      </div>
    </div>
  ),
}
