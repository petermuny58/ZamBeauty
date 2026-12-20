import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-full bg-secondary px-3 text-xs font-bold tracking-wide text-white uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
