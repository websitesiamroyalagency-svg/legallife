import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import { Spinner } from "@/components/ui/spinner"

const signatureMotion =
  "bg-primary/8 text-foreground hover:-translate-y-0.5 hover:bg-primary/14 active:translate-y-px active:bg-primary/10"

const signatureButtonStyles = cn(
  signatureMotion,
  "border-[1.5px] border-[color:var(--control-edge)] shadow-[var(--control-shadow-rest)] hover:border-[color:var(--control-edge-hover)] hover:shadow-[var(--control-shadow-hover)] active:shadow-[var(--control-shadow-pressed)] aria-expanded:border-[color:var(--control-edge-hover)] aria-expanded:bg-primary/14 aria-expanded:shadow-[var(--control-shadow-hover)]"
)

const raisedButtonStyles = cn(
  signatureButtonStyles,
  "border-2 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-ring",
  "motion-reduce:transition-none motion-reduce:hover:translate-none motion-reduce:active:not-aria-[haspopup]:translate-none"
)

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 touch-manipulation items-center justify-center rounded-md border border-transparent bg-clip-padding text-base font-medium tracking-[0.01em] whitespace-nowrap outline-none select-none transition-[background-color,border-color,color,box-shadow,transform] duration-(--motion-fast) ease-(--ease-out) focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/45 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: signatureButtonStyles,
        outline: signatureButtonStyles,
        quiet: signatureButtonStyles,
        raised: raisedButtonStyles,
        paper: cn(raisedButtonStyles, "bg-card text-card-foreground hover:bg-accent active:bg-accent"),
        inverse: cn(
          raisedButtonStyles,
          "text-(--paper) [--control-edge:var(--copper-light)] [--control-edge-hover:var(--paper)] focus-visible:outline-(--paper)",
          "[--control-shadow-rest:var(--control-depth-rest)] [--control-shadow-hover:var(--control-depth-hover)] [--control-shadow-pressed:var(--control-depth-pressed)]"
        ),
        framed: cn(
          signatureMotion,
          "border-2 border-primary shadow-[var(--control-depth-rest)]",
          "focus-visible:border-primary focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-6 focus-visible:outline-ring"
        ),
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-(--control-height) gap-2 px-5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xs: "h-8 gap-1 rounded-[min(var(--radius-md),8px)] px-2.5 text-sm in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-(--control-height-compact) gap-1.5 rounded-[min(var(--radius-md),10px)] px-4 text-sm in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        lg: "h-(--control-height-large) gap-2 px-6 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        trigger: "h-(--control-height) min-w-(--control-height) gap-2 px-3",
        icon: "size-(--control-height)",
        "icon-xs":
          "size-8 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm":
          "size-(--control-height-compact) rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
        "icon-lg": "size-(--control-height-large)",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean
  }

function Button({
  className,
  variant = "default",
  size = "default",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner aria-hidden="true" />}
      {children}
    </ButtonPrimitive>
  )
}

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: "paper" | "raised" | "inverse"
  size?: "default" | "lg"
  startIcon?: ReactNode
  endIcon?: ReactNode
}

function ButtonLink({
  variant = "raised",
  size = "default",
  startIcon,
  endIcon,
  children,
  className,
  ...props
}: ButtonLinkProps) {
  const split = Boolean(startIcon && endIcon)
  const trailing = variant === "paper" && endIcon && !startIcon
  return (
    <a
      data-slot="button-link"
      className={cn(
        buttonVariants({ variant, size }),
        "h-auto py-2 whitespace-normal",
        split || variant === "inverse" ? "min-w-0" : "max-w-full",
        size === "lg" ? "min-h-(--control-height-large)" : "min-h-(--control-height)",
        variant === "paper" && "text-center wrap-anywhere",
        variant === "raised" && "px-3",
        variant === "inverse" && "px-2",
        trailing && "px-9",
        split && "grid grid-cols-[auto_1fr_auto] gap-3 px-4 py-3",
        className
      )}
      {...props}
    >
      {startIcon}
      {split ? <span>{children}</span> : children}
      {trailing ? <span className="absolute right-4">{endIcon}</span> : endIcon}
    </a>
  )
}

type IconButtonProps = Omit<ButtonProps, "aria-label" | "children" | "size"> & {
  children: ReactNode
  label: string
  size?: "icon-xs" | "icon-sm" | "icon" | "icon-lg"
}

function IconButton({
  children,
  label,
  loading = false,
  disabled,
  size = "icon",
  ...props
}: IconButtonProps) {
  return (
    <Button
      aria-busy={loading || undefined}
      aria-label={label}
      disabled={disabled || loading}
      size={size}
      {...props}
    >
      {loading ? <Spinner aria-hidden="true" /> : children}
    </Button>
  )
}

export { Button, ButtonLink, IconButton, buttonVariants }
