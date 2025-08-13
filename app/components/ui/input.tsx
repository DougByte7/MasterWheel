import { cn } from "~/lib/utils"
import { Label } from "./label"
import { useId } from "react"
import clsx from "clsx"

function BaseInput({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <div
      className={cn(
        "relative p-2 h-10  w-full before:from-input before:to-input before:rounded-tr-lg before:rounded-bl-lg before:absolute before:inset-0 before:z-[-2] before:bg-gradient-to-br after:bg-card after:absolute after:inset-0.5 after:z-[-1] after:rounded-lg rounded-lg",
        props.value && "before:from-accent before:to-accent",
        className
      )}
    >
      <input
        type={type}
        data-slot="input"
        className={clsx(
          "flex h-full w-full mx-auto min-w-0 bg-transparent text-base font-sans shadow-xs transition-[color,box-shadow] outline-none",
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
        )}
        {...props}
      />
    </div>
  )
}

interface InputProps extends React.ComponentProps<"input"> {
  label?: string
  withAsterisk?: boolean
  description?: string
}
function Input({ label, id, withAsterisk, description, ...props }: InputProps) {
  const randomId = useId()
  id = id ?? randomId
  if (label) {
    return (
      <div className="grid w-full max-w-sm items-center gap-3">
        <div>
          <Label htmlFor={id}>
            {label}
            {withAsterisk && <span className="text-destructive">*</span>}
          </Label>
          {description && (
            <span className="text-muted-foreground text-xs">{description}</span>
          )}
        </div>
        <BaseInput id={id} {...props} />
      </div>
    )
  }

  return <BaseInput {...props} />
}

export { Input }
