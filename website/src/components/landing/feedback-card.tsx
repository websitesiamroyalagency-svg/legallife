import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { LockKeyholeIcon, MessageSquareQuoteIcon } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { cardSurfaces } from "@/components/ui/card"

const feedbackCardVariants = cva(
  "group/feedback relative flex min-w-0 flex-col overflow-hidden rounded-xl border text-card-foreground [--feedback-spacing:--spacing(6)] data-[size=compact]:[--feedback-spacing:--spacing(5)]",
  {
    variants: {
      placeholder: {
        false: "",
        true: "",
      },
      size: {
        compact: "",
        default: "",
      },
      tone: {
        accent: "",
        default: "",
        paper: "p-(--feedback-spacing) border-(--paper-highlight) [background:var(--surface-paper-raised)] text-(--paper-ink) shadow-[var(--surface-shadow-paper)]",
      },
    },
    compoundVariants: [
      {
        className: cardSurfaces.default,
        placeholder: false,
        tone: "default",
      },
      {
        className: cardSurfaces.accent,
        placeholder: false,
        tone: "accent",
      },
      {
        className:
          "border-dashed border-[color:var(--surface-edge-placeholder)] bg-card/60 shadow-none",
        placeholder: true,
        tone: "default",
      },
      {
        className:
          "border-dashed border-[color:var(--surface-edge-accent)] bg-primary/4 shadow-[var(--surface-shadow-rest)]",
        placeholder: true,
        tone: "accent",
      },
    ],
    defaultVariants: {
      placeholder: false,
      size: "default",
      tone: "default",
    },
  }
)

type FeedbackCardProps = Omit<ComponentProps<"article">, "children"> &
  VariantProps<typeof feedbackCardVariants> & {
    attribution?: ReactNode
    context?: ReactNode
    label?: ReactNode
    quote: ReactNode
  }

function PaperQuote({ placeholder, quote }: Pick<FeedbackCardProps, "placeholder" | "quote">) {
  return (
    <>
      <div
        aria-hidden="true"
        className="mb-4 flex h-7 items-center gap-3.5 text-(--copper-ink) after:h-px after:flex-1 after:bg-linear-to-r after:from-current/40 after:to-current/10"
      >
        <span className="h-7 font-editorial text-[length:var(--quote-mark-size)] leading-[0.9]">“</span>
      </div>
      {placeholder ? quote : (
        <blockquote className="font-editorial text-[length:var(--quote-size)] leading-[var(--quote-leading)] wrap-anywhere whitespace-pre-line text-pretty group-data-[size=compact]/feedback:text-[length:var(--quote-size-compact)]">
          {quote}
        </blockquote>
      )}
    </>
  )
}

function FeedbackDetails({
  label,
  quote,
  attribution,
  context,
}: Pick<FeedbackCardProps, "label" | "quote" | "attribution" | "context">) {
  return (
    <>
      <div className="flex flex-1 flex-col p-(--feedback-spacing)">
        <header className="flex items-start justify-between gap-4">
          <span className="flex items-center gap-2 text-sm font-medium tracking-[0.12em] text-primary/90 uppercase">
            <LockKeyholeIcon aria-hidden="true" className="size-4" />
            {label}
          </span>
          <span
            aria-hidden="true"
            className="grid size-(--control-height-compact) shrink-0 place-items-center rounded-md border border-[color:var(--surface-edge-accent)] bg-primary/8 text-primary shadow-[var(--quote-mark-shadow)]"
          >
            <MessageSquareQuoteIcon className="size-4" />
          </span>
        </header>
        <blockquote className="mt-8 flex-1">
          <p className="font-heading text-[length:var(--quote-size)] leading-[var(--quote-leading)] font-medium text-pretty group-data-[size=compact]/feedback:text-[length:var(--quote-size-compact)]">
            {quote}
          </p>
        </blockquote>
      </div>
      {(attribution || context) && (
        <footer className="border-t border-border px-(--feedback-spacing) py-5">
          {attribution && (
            <cite className="block text-base font-medium not-italic text-foreground">
              {attribution}
            </cite>
          )}
          {context && (
            <p className={cn("text-sm leading-6 text-muted-foreground", attribution && "mt-1")}>
              {context}
            </p>
          )}
        </footer>
      )}
    </>
  )
}

function FeedbackCard({
  attribution,
  className,
  context,
  label,
  placeholder = false,
  quote,
  size = "default",
  tone = "default",
  ...props
}: FeedbackCardProps) {
  const visibleLabel = label ?? (placeholder ? "Место для отзыва" : "Анонимный отзыв")

  return (
    <article
      className={cn(feedbackCardVariants({ placeholder, size, tone }), className)}
      data-placeholder={placeholder || undefined}
      data-size={size}
      data-slot="feedback-card"
      {...props}
    >
      {tone === "paper" ? (
        <PaperQuote placeholder={placeholder} quote={quote} />
      ) : (
        <FeedbackDetails label={visibleLabel} quote={quote} attribution={attribution} context={context} />
      )}
    </article>
  )
}

export { FeedbackCard }
