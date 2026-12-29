"use client";

import React, { useEffect, useRef, useState } from "react";
import { unsplashUrl } from "@/lib/unsplash";
import { IMAGE_HOSTS, IMAGE_WIDTHS } from "@/lib/image-config.mjs";

const R2_HOST = process.env.NEXT_PUBLIC_R2_HOST;

function canResize(src: string) {
  if (/\.(svg|gif)(\?|$)/i.test(src)) return false;
  if (src.startsWith("/")) return !src.startsWith("//");
  try {
    const { protocol, hostname } = new URL(src);
    return (
      protocol === "https:" &&
      (hostname === R2_HOST ||
        IMAGE_HOSTS.some((host) =>
          host.startsWith("**.") ? hostname.endsWith(host.slice(2)) : hostname === host
        ))
    );
  } catch {
    return false;
  }
}

/** The address of a picture at one width, or null when it only exists in its own size. */
function resizer(src: string): ((width: number) => string) | null {
  if (src.startsWith("https://images.unsplash.com/")) {
    return (width) => {
      const url = new URL(src);
      const w = Number(url.searchParams.get("w"));
      const h = Number(url.searchParams.get("h"));
      if (w && h) url.searchParams.set("h", String(Math.round((h / w) * width)));
      url.searchParams.set("w", String(width));
      url.searchParams.set("auto", "format");
      url.searchParams.set("q", "75");
      return url.href;
    };
  }
  if (!canResize(src)) return null;
  return (width) => `/_next/image/?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

interface SiteImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> {
  /** An Unsplash photo id, an upload path or a full address. */
  photo: string;
  /** How wide the picture is on the page. Lazy pictures are measured by the browser when it can. */
  sizes: string;
  alt: string;
}

/** A picture in the size the screen needs. Shows the original if resizing fails. */
export function SiteImage({ photo, sizes, alt, ...rest }: SiteImageProps) {
  const original = unsplashUrl(photo);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const ref = useRef<HTMLImageElement | null>(null);
  const at = failedSrc === original ? null : resizer(original);

  // An error before React starts never reaches onError.
  useEffect(() => {
    const img = ref.current;
    if (img?.currentSrc && img.complete && img.naturalWidth === 0) setFailedSrc(original);
  }, [original]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      ref={ref}
      alt={alt}
      sizes={at ? sizes : undefined}
      srcSet={at ? IMAGE_WIDTHS.map((w) => `${at(w)} ${w}w`).join(", ") : undefined}
      src={at ? at(1080) : original}
      onError={at ? () => setFailedSrc(original) : undefined}
    />
  );
}
