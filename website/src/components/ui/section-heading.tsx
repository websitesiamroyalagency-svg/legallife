import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

const sectionHeadingVariants = cva("grid w-full min-w-0", {
  variants: {
    align: {
      center: "mx-auto justify-items-center text-center",
      left: "justify-items-start text-left",
    },
    size: {
      compact: "max-w-[var(--measure-heading-compact)]",
      default: "max-w-[var(--measure-heading)]",
      display: "max-w-[var(--measure-heading-wide)]",
      hero: "max-w-[var(--measure-heading-wide)] wrap-anywhere",
      banner: "max-w-[var(--measure-heading)]",
      panel: "max-w-[var(--measure-heading)]",
    },
  },
  defaultVariants: {
    align: "left",
    size: "default",
  },
})

const sectionTitleVariants = cva(
  "font-heading font-medium text-balance text-foreground [letter-spacing:var(--heading-section-tracking)] [line-height:var(--heading-section-leading)] [text-shadow:var(--heading-section-shadow)]",
  {
    variants: {
      size: {
        compact: "text-[length:var(--heading-section-size-compact)]",
        default: "text-[length:var(--heading-section-size)]",
        display: "text-[length:var(--heading-section-size-display)]",
        hero: "text-[length:var(--heading-hero-mobile-size)] @4xl:text-[length:var(--heading-hero-size)]",
        banner: "text-[length:var(--heading-editorial-banner)]",
        panel: "text-[length:var(--heading-editorial-panel)]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const editorialTitle = cva(
  "font-editorial font-normal tracking-(--heading-editorial-tracking) text-balance text-foreground text-[length:var(--heading-editorial-size)] leading-tight",
  {
    variants: {
      size: {
        default: "",
        compact: "",
        display: "",
        hero: "text-[length:var(--heading-editorial-hero)] leading-(--heading-editorial-leading)",
        banner: "text-[length:var(--heading-editorial-banner)] leading-(--heading-editorial-leading)",
        panel: "text-[length:var(--heading-editorial-panel)] leading-[1.05]",
      },
    },
  }
)

type SectionHeadingProps = Omit<ComponentProps<"div">, "title"> &
  VariantProps<typeof sectionHeadingVariants> & {
    accent?: ReactNode
    description?: ReactNode
    eyebrow?: ReactNode
    level?: 1 | 2 | 3
    variant?: "default" | "editorial"
    title: ReactNode
    titleId?: string
  }

function SectionHeading({
  accent,
  align = "left",
  className,
  description,
  eyebrow,
  level = 2,
  size = "default",
  title,
  titleId,
  variant = "default",
  ...props
}: SectionHeadingProps) {
  const editorial = variant === "editorial"
  const hero = size === "hero"
  const AccentTag = editorial ? "em" : "span"
  const HeadingTag: "h1" | "h2" | "h3" =
    level === 1 ? "h1" : level === 3 ? "h3" : "h2"

  return (
    <div
      className={cn(sectionHeadingVariants({ align, size }), className)}
      data-align={align}
      data-size={size}
      {...props}
    >
      {eyebrow && (
        <p className={cn(
          "flex items-center font-medium uppercase before:h-px before:bg-primary/75",
          editorial
            ? "gap-2.5 text-xs tracking-[0.18em] text-primary before:w-6"
            : "gap-3 text-sm tracking-[0.14em] text-primary/90 before:w-8 before:shadow-[0_0_1rem_color-mix(in_oklch,var(--primary),transparent_28%)]"
        )}>
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={cn(
          editorial
            ? editorialTitle({ size })
            : sectionTitleVariants({ size }),
          eyebrow && (editorial ? "mt-1.5" : "mt-4")
        )}
        id={titleId}
      >
        {title}
        {accent && (
          <>{" "}<AccentTag className={cn("text-primary", (hero || size === "panel") && "block")}>{accent}</AccentTag></>
        )}
      </HeadingTag>
      {description && (
        <p className={cn(
          "mt-5 max-w-[var(--measure-copy)] text-base leading-7 text-muted-foreground text-pretty sm:text-lg sm:leading-8",
          hero && editorial && "max-w-(--measure-hero-copy) text-balance leading-[1.46] sm:leading-[1.46]",
          hero && !editorial && "@max-[40rem]:text-base @max-[40rem]:leading-relaxed"
        )}>
          {description}
        </p>
      )}
    </div>
  )
}

export { SectionHeading, sectionHeadingVariants, sectionTitleVariants }
