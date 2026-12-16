import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper)] px-3.5 py-2 text-[16px] text-[var(--ink)] transition-colors duration-150 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[var(--ink)] placeholder:text-[var(--ink-3)] focus-visible:border-[var(--forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--forest)] focus-visible:outline-offset-[3px] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[var(--error)]",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
