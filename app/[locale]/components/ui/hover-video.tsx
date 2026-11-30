"use client";

import { useRef } from "react";

interface HoverVideoProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
}

export function HoverVideo({ src, poster, title, className = "" }: HoverVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  const play = () => ref.current?.play().catch(() => {});
  const stop = () => {
    const video = ref.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={title}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      className={className}
    />
  );
}
