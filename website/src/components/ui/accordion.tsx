import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import { ChevronDownIcon, ChevronUpIcon, PlusIcon } from "lucide-react"
import { createContext, useContext } from "react"

import styles from "./accordion.module.css"

type AccordionVariant = "default" | "numbered" | "disclosure"
const AccordionStyle = createContext<AccordionVariant>("default")

function Accordion({
  className,
  variant = "default",
  ...props
}: AccordionPrimitive.Root.Props & { variant?: AccordionVariant }) {
  return (
    <AccordionStyle.Provider value={variant}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        className={cn(
          "flex w-full flex-col",
          variant === "numbered" && ["border-y", styles.anchored],
          variant === "disclosure" && "border-t",
          className
        )}
        {...props}
      />
    </AccordionStyle.Provider>
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  indicator,
  ...props
}: AccordionPrimitive.Trigger.Props & { indicator?: "chevron" | "plus" }) {
  const variant = useContext(AccordionStyle)
  const numbered = variant === "numbered"
  const icon = indicator ?? (numbered ? "plus" : "chevron")
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50",
          variant !== "default" && "items-center focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-reduce:transition-none",
          numbered && "grid min-h-(--control-height-large) min-w-0 scroll-mt-5 grid-cols-[1.375rem_minmax(0,1fr)_auto] gap-2.5 border-0 py-3 text-[length:var(--control-label-large)] leading-snug tracking-tight hover:text-primary hover:no-underline aria-expanded:font-semibold aria-expanded:text-primary",
          variant === "disclosure" && "min-h-(--control-height) gap-3 px-2 py-5 text-base focus-visible:border-transparent",
          className
        )}
        {...props}
      >
        {children}
        {icon === "plus" ? (
          <PlusIcon aria-hidden="true" className="size-5 shrink-0 text-primary motion-safe:transition-transform group-aria-expanded/accordion-trigger:rotate-45" />
        ) : (
          <>
            <ChevronDownIcon aria-hidden="true" data-slot="accordion-trigger-icon" className="pointer-events-none ml-auto size-4 text-muted-foreground shrink-0 group-aria-expanded/accordion-trigger:hidden" />
            <ChevronUpIcon aria-hidden="true" data-slot="accordion-trigger-icon" className="pointer-events-none ml-auto size-4 text-muted-foreground hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />
          </>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  const variant = useContext(AccordionStyle)
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(styles.panel, "overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up")}
      {...props}
    >
      <div
        className={cn(
          "h-(--accordion-panel-height) pt-0 pb-4 data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          variant === "numbered" && "pr-1 pl-8",
          variant === "disclosure" && "pb-6",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
