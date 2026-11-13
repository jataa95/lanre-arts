"use client";

import { useEffect, useRef } from "react";

// Muted looping video that only plays while on screen.
export default function LazyVideo({ src, poster, className = "", controls = false, muted = true, loop = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || controls) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.1 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [controls]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted={muted}
      loop={loop}
      playsInline
      controls={controls}
      preload={controls ? "metadata" : "none"}
      className={className}
    />
  );
}
