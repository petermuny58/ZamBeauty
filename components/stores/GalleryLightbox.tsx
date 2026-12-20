"use client";

import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export function GalleryLightbox({
  images,
  storeName,
}: {
  images: string[];
  storeName: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    dialogRef.current?.close();
    triggerRef.current?.focus();
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, prev, next]);

  if (images.length === 0) return null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((src, index) => (
          <li key={`${src}-${index}`}>
            <button
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              className="block w-full overflow-hidden rounded-2xl border border-line bg-white text-left"
              aria-label={`Open photo ${index + 1} of ${images.length} for ${storeName}`}
            >
              <ImageWithFallback
                src={src}
                fallback="/placeholders/store.svg"
                alt={`${storeName} photo ${index + 1}`}
                width={800}
                height={600}
                sizes="(min-width: 640px) 33vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${storeName} photo viewer`}
        onClose={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="m-auto max-h-[90vh] w-[94vw] max-w-3xl rounded-2xl border border-line bg-white p-4 shadow-2xl backdrop:bg-ink/75"
      >
        {activeIndex !== null ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-muted">
                Photo {activeIndex + 1} of {images.length}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line px-3 text-sm font-semibold text-ink"
              >
                <X className="size-4" aria-hidden="true" />
                Close
              </button>
            </div>
            <ImageWithFallback
              src={images[activeIndex] ?? ""}
              fallback="/placeholders/store.svg"
              alt={`${storeName} photo ${activeIndex + 1}`}
              width={1200}
              height={900}
              sizes="90vw"
              className="max-h-[65vh] w-full rounded-xl object-contain"
            />
            {images.length > 1 ? (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line px-4 text-sm font-semibold text-ink"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line px-4 text-sm font-semibold text-ink"
                >
                  Next
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
