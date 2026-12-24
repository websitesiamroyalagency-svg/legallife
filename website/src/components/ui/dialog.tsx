import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({
  variant = "default",
  className,
  ...props
}: DialogPrimitive.Trigger.Props & { variant?: "default" | "inline" | "row" }) {
  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      className={(state) => cn(
        variant !== "default" && "flex min-h-(--control-height) cursor-pointer items-center gap-2 text-left text-base leading-tight font-medium tracking-tight hover:text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "inline" && "px-3 @sm:px-6 @md:justify-center",
        variant === "row" && "gap-3 border-t py-5 text-primary",
        typeof className === "function" ? className(state) : className
      )}
      {...props}
    />
  )
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  variant = "default",
  ...props
}: DialogPrimitive.Popup.Props & {
  variant?: "default" | "sheet"
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed left-1/2 z-50 grid w-full -translate-x-1/2 rounded-xl text-sm ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-md data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          variant === "sheet"
            ? "landing-paper bottom-0 max-h-[90dvh] max-w-full translate-y-0 gap-4 overflow-y-auto overscroll-contain rounded-b-none bg-background p-5 pb-[calc(1.5rem+var(--safe-area-bottom))] text-foreground sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:rounded-xl sm:p-6"
            : "top-1/2 max-w-[calc(100%-2rem)] -translate-y-1/2 gap-6 bg-popover p-6 text-popover-foreground",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-4 right-4"
                size="icon-sm"
              />
            }
          >
            <XIcon
            />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogSheet({
  title,
  closeLabel,
  finalFocus,
  lang,
  children,
}: {
  title: React.ReactNode
  closeLabel: string
  finalFocus?: DialogPrimitive.Popup.Props["finalFocus"]
  lang?: string
  children: React.ReactNode
}) {
  return (
    <DialogContent variant="sheet" showCloseButton={false} lang={lang} finalFocus={finalFocus}>
      <div className="flex items-center justify-between gap-2">
        <DialogTitle className="text-2xl font-semibold tracking-tight wrap-anywhere">{title}</DialogTitle>
        <DialogClose
          aria-label={closeLabel}
          className="grid size-(--control-height) shrink-0 cursor-pointer place-items-center rounded-full border hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
          <XIcon aria-hidden="true" className="size-5" />
        </DialogClose>
      </div>
      {children}
    </DialogContent>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("font-heading leading-none font-medium", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  variant = "default",
  ...props
}: DialogPrimitive.Description.Props & { variant?: "default" | "body" | "note" }) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        variant === "body" && "text-base leading-relaxed",
        variant === "note" && "flex items-start gap-3 border-t pt-4 text-base",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogSheet,
  DialogTitle,
  DialogTrigger,
}
