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
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
    "disabled:pointer-events-none disabled:opacity-60 disabled:transform-none disabled:shadow-none",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
    // Smooth hover animations - subtle scale and enhanced shadow
    "hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] active:transition-none",
    "disabled:hover:scale-100 disabled:hover:shadow-none",
  ],
  {
    variants: {
      variant: {
        // Primary - High contrast using blue colors
        default: [
          "bg-blue-600 text-white shadow-md",
          "hover:bg-blue-700 hover:shadow-lg",
        ],
        // Secondary - Subtle design using gray colors  
        secondary: [
          "bg-gray-100 text-gray-900 shadow-sm border border-gray-200",
          "hover:bg-gray-200 hover:text-gray-900 hover:border-gray-300 hover:shadow-md",
        ],
        // Outline - Clean border with hover fill
        outline: [
          "bg-white text-gray-900 border-2 border-gray-300 shadow-sm",
          "hover:bg-gray-50 hover:text-gray-900 hover:border-gray-400 hover:shadow-md",
        ],
        // Destructive variant
        destructive: [
          "bg-red-600 text-white shadow-md",
          "hover:bg-red-700 hover:text-white hover:shadow-lg",
        ],
        ghost: [
          "bg-transparent text-gray-900",
          "hover:bg-gray-100 hover:text-gray-900",
        ],
        link: [
          "bg-transparent text-blue-600 underline-offset-4",
          "hover:underline hover:text-blue-700",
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
