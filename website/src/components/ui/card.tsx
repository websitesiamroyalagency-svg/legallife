import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

export const cardSurfaces = {
  default: "border-[color:var(--surface-edge)] bg-card shadow-[var(--surface-shadow-rest)]",
  accent: "border-[color:var(--surface-edge-accent)] bg-[color-mix(in_oklch,var(--card),var(--primary)_4%)] shadow-[var(--surface-shadow-accent)]",
}

const floatingCard =
  "gap-0 border-0 pt-0 pb-1.5 text-(--paper-ink) shadow-[var(--surface-shadow-floating)] [--card-spacing:var(--card-inset-fluid)]"

const cardVariants = cva(
  "group/card relative flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl border py-(--card-spacing) text-base text-card-foreground outline-none [--card-spacing:--spacing(6)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
  {
    variants: {
      variant: {
        paper: cn(floatingCard, "bg-(--paper)"),
        clay: cn(floatingCard, "bg-(--surface-paper-clay)"),
        sage: cn(floatingCard, "bg-(--surface-sage)"),
        ...cardSurfaces,
      },
      size: {
        default: "",
        sm: "",
      },
      interactive: {
        true: "touch-manipulation no-underline transition-[background-color,border-color,box-shadow,transform] duration-(--motion-fast) ease-(--ease-out) hover:-translate-y-0.5 hover:border-[color:var(--surface-edge-hover)] hover:shadow-[var(--surface-shadow-hover)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/35 active:translate-y-px active:shadow-[var(--surface-shadow-pressed)]",
        false: "",
      },
    },
    defaultVariants: {
      interactive: false,
      size: "default",
      variant: "default",
    },
  }
)

type CardStyleProps = VariantProps<typeof cardVariants>

function Card({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & CardStyleProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(cardVariants({ size, variant }), className)}
      {...props}
    />
  )
}

function CardLink({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"a"> & CardStyleProps) {
  return (
    <a
      data-slot="card"
      data-size={size}
      className={cn(cardVariants({ interactive: true, size, variant }), className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-xl leading-snug font-medium group-data-[size=sm]/card:text-lg",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-base leading-7 text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: "default" | "editorial" }) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        "flex flex-col px-(--card-spacing)",
        variant === "editorial"
          ? "gap-2 pt-4 leading-[1.4] tracking-(--tracking-copy) wrap-anywhere text-pretty"
          : "gap-3",
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, divided, ...props }: React.ComponentProps<"div"> & { divided?: boolean }) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
        divided && "border-t border-border",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardLink,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  cardVariants,
}
