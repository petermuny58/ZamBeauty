"use client";

import { whatsappLink } from "@/lib/format";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function WhatsAppButton({ number, message }: { number: string; message: string }) {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => {
      setHide(entry.isIntersecting);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (hide) return null;

  return (
    <a
      href={whatsappLink(number, message)}
      className="no-print fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#128C7E] px-4 text-sm font-semibold text-white shadow-lg"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      WhatsApp
    </a>
  );
}
