"use client";

import { NAV_LINKS } from "@/lib/labels";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function MobileNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenPath(pathname)}
      >
        <Menu className="size-5" aria-hidden="true" />
        Menu
      </button>
      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpenPath(null)}
        className="lg:hidden"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <p className="font-display text-lg font-bold">Menu</p>
          <button
            type="button"
            onClick={() => setOpenPath(null)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold"
          >
            <X className="size-5" aria-hidden="true" />
            Close
          </button>
        </div>
        <nav className="flex flex-col p-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center rounded-xl px-3 text-lg font-semibold"
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
