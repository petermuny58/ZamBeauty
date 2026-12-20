import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <article className={cn("overflow-hidden rounded-2xl border border-line bg-card shadow-[var(--shadow-card)]", className)}>
      {children}
    </article>
  );
}
