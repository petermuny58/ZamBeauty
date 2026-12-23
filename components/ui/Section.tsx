import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

export function Section({
  id,
  title,
  subtitle,
  href,
  actionLabel = "View all",
  children,
  className,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  href?: string;
  actionLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-12 sm:py-16", className)}>
      <Container>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
            {subtitle ? <p className="mt-2 text-base text-muted">{subtitle}</p> : null}
          </div>
          {href ? (
            <Link href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4">
              {actionLabel}
            </Link>
          ) : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
