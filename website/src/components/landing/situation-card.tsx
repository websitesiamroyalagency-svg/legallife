import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { MinusIcon, PlusIcon } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { cardSurfaces } from "@/components/ui/card"

const situationCardVariants = cva(
  "group/situation relative overflow-hidden rounded-xl border text-foreground outline-none transition-[background-color,border-color,box-shadow,transform] duration-(--motion-fast) ease-(--ease-out) open:border-[color:var(--surface-edge-open)] open:bg-[color-mix(in_oklch,var(--card),var(--primary)_5%)] open:shadow-[var(--surface-shadow-open)]",
  {
    variants: {
      tone: {
        accent: cn(cardSurfaces.accent, "hover:border-[color:var(--surface-edge-hover)] hover:shadow-[var(--surface-shadow-hover)]"),
        default: cn(cardSurfaces.default, "hover:border-[color:var(--surface-edge-accent)] hover:shadow-[var(--surface-shadow-accent)]"),
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
)

type SituationCardProps = Omit<ComponentProps<"details">, "title"> &
  VariantProps<typeof situationCardVariants> & {
    children: ReactNode
    description: ReactNode
    eyebrow?: ReactNode
    title: ReactNode
  }

function SituationCard({
  children,
  className,
  description,
  eyebrow = "Ситуация",
  title,
  tone = "default",
  ...props
}: SituationCardProps) {
  return (
    <details
      className={cn(situationCardVariants({ tone }), className)}
      data-slot="situation-card"
      {...props}
    >
      <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-start gap-4 p-5 outline-none select-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/40 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          {eyebrow && (
            <span className="block text-sm font-medium tracking-[0.12em] text-primary/90 uppercase">
              {eyebrow}
            </span>
          )}
          <span className={cn("block font-heading text-xl leading-snug font-medium text-balance", eyebrow && "mt-3")}>
            {title}
          </span>
          <span className="mt-3 block text-base leading-7 text-muted-foreground text-pretty">
            {description}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="grid size-(--control-height-compact) shrink-0 place-items-center rounded-md border border-[color:var(--surface-edge-accent)] bg-primary/8 text-primary shadow-[var(--surface-shadow-accent)] transition-[background-color,border-color,box-shadow,transform] duration-(--motion-fast) ease-(--ease-out) group-hover/situation:border-[color:var(--surface-edge-hover)] group-hover/situation:bg-primary/14 group-open/situation:translate-y-px group-open/situation:shadow-[var(--surface-shadow-pressed)]"
        >
          <PlusIcon className="size-4 group-open/situation:hidden" />
          <MinusIcon className="hidden size-4 group-open/situation:block" />
        </span>
      </summary>
      <div className="animate-in fade-in slide-in-from-top-1 border-t border-border px-5 pt-5 pb-6 text-base leading-7 duration-(--motion-fast) sm:px-6 sm:pt-6">
        {children}
      </div>
    </details>
  )
}

export { SituationCard }
