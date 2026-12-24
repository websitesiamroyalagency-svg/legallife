import { cn } from 'cn'

import { FeedbackCard } from './feedback-card'

type FeedbackSlotsProps = {
  lang: 'ru' | 'en'
  lines?: readonly number[]
}

// Reserve the card layout until approved review text is available.
export function FeedbackSlots({ lang, lines = [4, 6] }: FeedbackSlotsProps) {
  const label = lang === 'ru' ? 'Место для отзыва' : 'Review placeholder'

  return lines.map((length, index) => (
    <FeedbackCard
      key={index}
      tone="paper"
      placeholder
      aria-label={`${label} ${index + 1}`}
      quote={
        <div aria-hidden="true" className="grid gap-3.5">
          {Array.from({ length }, (_, line) => (
            <span
              key={line}
              className={cn(
                'h-2.5 rounded-xs bg-foreground/15',
                line < length - 1 ? 'even:w-11/12' : index === 1 ? 'w-1/2' : 'w-3/5',
              )}
            />
          ))}
        </div>
      }
    />
  ))
}
