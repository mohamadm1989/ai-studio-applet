import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, label, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        {label && <label className="text-[16px] font-medium text-on-surface">{label}</label>}
        <input
          type={type}
          className={cn(
            "flex h-[48px] w-full rounded-[4px] border border-outline-variant bg-surface px-4 text-sm text-on-surface ring-offset-surface file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-on-surface-variant/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
            error && "border-error focus-visible:ring-error focus-visible:border-error",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <span className="text-sm text-error font-medium mt-1">{error}</span>}
      </div>
    )
  }
)
Input.displayName = "Input"
