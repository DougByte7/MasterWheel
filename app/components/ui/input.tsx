import { cn } from "~/lib/utils"
import { Label } from "./label"
import { useId } from "react"

function BaseInput({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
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
