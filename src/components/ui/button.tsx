import * as React from "react"
import { cn } from "@/lib/utils"

type Variant = "default" | "ghost" | "outline"
type Size = "sm" | "default" | "lg"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-[transform,colors,shadow,background] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"

const variantClass: Record<Variant, string> = {
  default:
    "bg-[linear-gradient(135deg,#7c3aed_0%,#6d28d9_50%,#4f46e5_100%)] text-white shadow-[0_8px_24px_rgba(99,102,241,0.35)] border border-white/10",
  ghost: "bg-white/10 text-white hover:bg-white/15 border border-white/15 backdrop-blur-md",
  outline: "border border-white/20 bg-transparent text-white hover:bg-white/10",
}

const sizeClass: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  default: "h-10 px-5",
  lg: "h-11 px-6 text-base",
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(base, variantClass[variant], sizeClass[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
