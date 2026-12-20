"use client";

import { MapPinned } from "lucide-react";
import { useState } from "react";

export function ClickToLoadMap({ lat, lng, title }: { lat: number; lng: number; title: string }) {
  const [show, setShow] = useState(false);

  if (!show) {
    return (
      <button
        type="button"
        onClick={() => setShow(true)}
        className="flex min-h-44 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/30 bg-primary/5 px-4 text-primary"
      >
        <MapPinned className="size-6" aria-hidden="true" />
        <span className="text-base font-semibold">Show map</span>
        <span className="text-sm text-muted">Loads an embedded map only after you tap.</span>
      </button>
    );
  }

  const src = `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

  return (
    <iframe
      title={title}
      src={src}
      className="h-72 w-full rounded-2xl border border-line"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
