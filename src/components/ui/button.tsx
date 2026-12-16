import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] text-[15px] font-medium transition-[background-color,color,border-color,opacity,transform] duration-200 ease-brook focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg.lucide-arrow-right]:transition-transform [&_svg.lucide-arrow-right]:duration-200 [&_svg.lucide-arrow-right]:ease-brook hover:[&_svg.lucide-arrow-right]:translate-x-1 active:translate-y-px",
  {
    variants: {
      variant: {
        default: "bg-[var(--forest)] text-[var(--paper)] hover:bg-[var(--forest-deep)]",
        inverted: "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-2)]",
        outline:
          "border border-[var(--hairline-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--forest)] hover:bg-[var(--forest)] hover:text-[var(--paper)]",
        destructive: "bg-[var(--error)] text-[var(--paper)] hover:opacity-90",
        secondary: "bg-[var(--paper-2)] text-[var(--ink)] hover:bg-[var(--hairline)]",
        ghost: "text-[var(--ink)] hover:bg-[var(--paper-2)]",
        link: "text-[var(--forest)] underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        sm: "min-h-11 px-4 text-sm",
        lg: "min-h-12 px-7 text-[15px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
