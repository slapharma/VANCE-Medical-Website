"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ScrollPreview: the framed window for the auto-scrolling site screenshot.
 *
 * The scroll animation stays off until the window is on screen. When the
 * window first becomes visible, the animation class is added. The CSS gives
 * that animation a 1 s start delay (see `.animate-ghh-scroll` in globals.css),
 * so the scroll begins one second after the section appears.
 *
 * If IntersectionObserver is missing, the animation starts at once, so the
 * preview never stays frozen.
 */
export function ScrollPreview({ children }: { children: React.ReactNode }) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[5/6] w-full overflow-hidden bg-white"
    >
      <div
        className={`absolute inset-x-0 top-0 ${started ? "animate-ghh-scroll" : ""}`}
      >
        {children}
      </div>
      {/* Subtle top + bottom fade so the scroll feels less abrupt */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent"
      />
    </div>
  );
}
