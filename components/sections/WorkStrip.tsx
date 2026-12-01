"use client";

import * as React from "react";

// The recent-work strip: it moves on its own, steadily, and isn't swiped or dragged.
// It pauses while a mouse is over it so a review can be read. Children are rendered twice by
// the caller (second copy aria-hidden) so the loop is seamless.
const SPEED = 2.2; // px per frame, about 130px a second

export function WorkStrip({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const paused = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, x = 0, last = 0;
    const tick = (t: number) => {
      const dt = last ? Math.min(3, (t - last) / 16.67) : 1;
      last = t;
      if (!paused.current) {
        x += SPEED * dt;
        const half = el.scrollWidth / 2;
        if (half > 0 && x >= half) x -= half;
        el.style.transform = `translate3d(${-x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="overflow-hidden px-6 md:px-8 lg:px-12"
      aria-label={label}
      role="region"
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
    >
      <div ref={ref} className="will-change-transform">
        <ul className="flex w-max items-stretch">{children}</ul>
      </div>
    </div>
  );
}
