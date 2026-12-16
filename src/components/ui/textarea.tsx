import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper)] px-3.5 py-3 text-[16px] text-[var(--ink)] transition-colors duration-150 placeholder:text-[var(--ink-3)] focus-visible:border-[var(--forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--forest)] focus-visible:outline-offset-[3px] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[var(--error)]",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
