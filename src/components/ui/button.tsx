"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "mx-auto flex w-fit items-center justify-center gap-2 rounded-button text-center font-medium leading-snug transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-button text-white hover:bg-button-hover",
        inverse: "bg-cream text-sage-deep hover:bg-paper",
        outline: "border border-line bg-paper text-ink hover:border-sage-mid hover:bg-mist",
        ghost: "text-sage-deep hover:bg-mist",
      },
      size: {
        default: "min-h-12 px-6 py-3 text-base",
        lg: "min-h-14 px-7 py-3.5 text-base",
        sm: "min-h-10 px-4 py-2 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
