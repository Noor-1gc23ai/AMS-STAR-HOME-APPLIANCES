import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_4px_20px_-2px_rgba(37,99,235,0.4)] hover:shadow-[0_6px_28px_0_rgba(37,99,235,0.6)] hover:bg-primary/95 hover:-translate-y-0.5 border border-white/20 dark:border-white/10",
        primary:
          "bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white shadow-[0_4px_24px_-2px_rgba(37,99,235,0.5)] hover:shadow-[0_8px_32px_0_rgba(37,99,235,0.7)] hover:-translate-y-0.5 hover:brightness-110 border border-white/20",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 hover:-translate-y-0.5 border border-border/50 backdrop-blur-md",
        outline:
          "border border-border/80 bg-background/50 backdrop-blur-md text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground hover:border-primary/40 hover:-translate-y-0.5",
        ghost:
          "text-foreground/80 hover:bg-accent/80 hover:text-accent-foreground hover:bg-muted/50",
        glass:
          "bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/15 text-foreground backdrop-blur-xl shadow-lg hover:bg-white/20 dark:hover:bg-white/10 hover:-translate-y-0.5",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 hover:-translate-y-0.5",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-13 rounded-2xl px-8 text-base font-semibold",
        xl: "h-14 rounded-2xl px-10 text-lg font-semibold",
        icon: "h-11 w-11 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

