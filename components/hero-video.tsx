"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  /** load and play only when this media query matches (saves mobile data) */
  media?: string;
  poster?: string;
  className?: string;
  label: string;
};

/**
 * Muted looping background video. Plays only when on screen and when the
 * visitor has not asked for reduced motion; otherwise the poster stays.
 */
export function AmbientVideo({ src, poster, className, label, media }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (media && !window.matchMedia(media).matches) return;
    if (!video.getAttribute("src")) {
      video.src = src;
      video.load();
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [media, src]);

  return (
    <video
      ref={ref}
      className={className}
      src={media ? undefined : src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}
