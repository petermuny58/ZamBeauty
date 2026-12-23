"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";

export function ShareButton({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);

  function pageUrl() {
    return window.location.href;
  }

  async function onShare() {
    const url = pageUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        /* The visitor dismissed the share sheet. */
      }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${text}\n${url}`)}`, "_blank", "noopener,noreferrer");
  }

  function onWhatsapp() {
    const url = pageUrl();
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${text}\n${url}`)}`, "_blank", "noopener,noreferrer");
  }

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={onShare}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark"
      >
        <Share2 className="size-4" aria-hidden="true" />
        Share
      </button>
      <button
        type="button"
        onClick={onWhatsapp}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#128C7E] px-4 text-sm font-semibold text-white"
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold"
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
