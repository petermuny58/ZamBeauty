"use client";

import Image from "next/image";
import { useState } from "react";

export function ImageWithFallback({
  src,
  alt,
  fallback,
  width,
  height,
  className,
  sizes,
  priority = false,
  fill = false,
}: {
  src: string;
  alt: string;
  fallback: string;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const current = !src || failed ? fallback : src;

  return (
    <Image
      src={current}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      unoptimized={current.endsWith(".svg")}
      onError={() => setFailed(true)}
    />
  );
}
