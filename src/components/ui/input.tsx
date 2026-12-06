import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-14 w-full rounded-control border border-line bg-paper px-4 text-base text-ink shadow-none outline-none placeholder:text-ink/35",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
