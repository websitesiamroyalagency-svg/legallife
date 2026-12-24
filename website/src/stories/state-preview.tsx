import type { ReactNode } from 'react'

type StatePreviewProps = {
  children: ReactNode
  label: string
  state?: 'hover' | 'focus' | 'pressed'
}

export function StatePreview({ children, label, state }: StatePreviewProps) {
  return (
    <div className="grid content-start gap-2" data-preview-state={state}>
      <span className="text-sm text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}
