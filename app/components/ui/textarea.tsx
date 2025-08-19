import * as React from "react"

import { cn } from "~/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <div
      className={cn(
        "relative p-2 max-w-full before:from-input before:to-input before:rounded-tr-lg before:rounded-bl-lg before:absolute before:inset-0 before:z-[-2] before:bg-gradient-to-br after:bg-card after:absolute after:inset-0.5 after:z-[-1] after:rounded-lg rounded-lg",
        props.value && "before:from-accent before:to-accent",
        className
      )}
    >
      <textarea
        data-slot="textarea"
        className={
          "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 aria-invalid:border-destructive flex field-sizing-content min-h-16 h-full w-full rounded-md bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50"
        }
        {...props}
      />
    </div>
  )
}

export { Textarea }
