import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "~/lib/utils"

const buttonVariants = cva(
  "relative inline-flex items-center shadow-2xl justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:after:bg-card/80 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive before:absolute before:inset-0 before:z-[-2] before:bg-gradient-to-br before:from-[#9bfcff] before:to-[#2642b9] after:bg-card after:absolute after:inset-0 after:z-[-1]",
  {
    variants: {
      variant: {
        default:
          "text-primary-foreground rounded-full before:rounded-full after:rounded-full hover:scale-115",
        destructive:
          "before:from-red-200 before:to-destructive disabled:before:from-slate-200 disabled:text-slate-500 disabled:before:to-slate-500 rounded-lg before:rounded-tr-lg before:rounded-bl-lg after:rounded-lg hover:scale-115 text-destructive",
        outline:
          "rounded-lg before:rounded-tr-lg before:rounded-bl-lg after:rounded-lg hover:scale-115",
        icon: "rounded-full before:rounded-full after:rounded-full hover:scale-115",
        // secondary:
        //   "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        // link: "text-primary underline-offset-4 hover:underline",
        input:
          "before:from-input before:to-input before:rounded-tr-lg before:rounded-bl-lg after:rounded-lg font-normal font-sans selection:bg-primary selection:text-primary-foreground rounded-lg flex w-full min-w-0 px-3 py-1 shadow-xs !text-base transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
      },
      size: {
        default: "text-base p-2 after:m-0.5",
        // sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        // lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        // icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
