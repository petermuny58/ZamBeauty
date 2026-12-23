import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      id={id}
      className={cn("overflow-hidden rounded-2xl border border-line bg-card shadow-[var(--shadow-card)]", className)}
    >
      {children}
    </article>
  );
}
