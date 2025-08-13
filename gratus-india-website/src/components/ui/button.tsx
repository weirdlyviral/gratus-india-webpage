import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    // Base styles - Modern design with smooth animations
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold",
    "rounded-xl text-sm leading-none tracking-wide",
    "transition-all duration-200 ease-out transform-gpu will-change-transform",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-60 disabled:transform-none disabled:shadow-none",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
    // Smooth hover animations - subtle scale and enhanced shadow
    "hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] active:transition-none",
    "disabled:hover:scale-100 disabled:hover:shadow-none",
  ],
  {
    variants: {
      variant: {
        // Primary - High contrast using custom primary colors
        default: [
          "bg-primary text-primary-foreground shadow-md",
          "hover:bg-primary/90 hover:shadow-xl",
        ],
        // Secondary - Subtle design using custom secondary colors  
        secondary: [
          "bg-secondary text-secondary-foreground shadow-sm border border-border",
          "hover:bg-secondary/80 hover:border-border/80 hover:shadow-md",
        ],
        // Outline - Clean border with hover fill using custom colors
        outline: [
          "bg-transparent text-foreground border-2 border-border shadow-sm",
          "hover:bg-foreground hover:text-background hover:border-foreground hover:shadow-md",
        ],
        // Legacy variants for backward compatibility
        destructive: [
          "bg-destructive text-destructive-foreground shadow-md",
          "hover:bg-destructive/90 hover:shadow-xl",
        ],
        ghost: [
          "bg-transparent text-foreground",
          "hover:bg-accent hover:text-accent-foreground",
        ],
        link: [
          "bg-transparent text-primary underline-offset-4",
          "hover:underline hover:text-primary/80",
        ],
      },
      size: {
        // Modern sizing with better proportions
        default: "h-11 px-6 py-3 has-[>svg]:px-4",
        sm: "h-9 px-4 py-2 text-xs has-[>svg]:px-3",
        lg: "h-13 px-8 py-4 text-base has-[>svg]:px-6",
        icon: "size-11 p-0",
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
