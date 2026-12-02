"use client";

import * as React from "react";
import { EnquiryButton } from "../enquiry/EnquiryButton";
import { CallLink } from "../ui/actions";
import { cn } from "../../lib/utils";

// Phones and tablets: the three ways in, out of the way while reading.
// It slides away as soon as the page moves, and comes back only once the page has stopped
// (including momentum scrolling after the finger lifts) and no finger is on the screen.
// A plain tap doesn't move it, and a touch on the bar itself is ignored, so its buttons always work.
const SETTLE_MS = 400;

export function BottomBar() {
  const [hidden, setHidden] = React.useState(false);
  const bar = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let touching = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (!touching) setHidden(false); }, SETTLE_MS);
    };
    const onScroll = () => { setHidden(true); settle(); };
    const onTouchStart = (e: TouchEvent) => {
      if (bar.current && e.target instanceof Node && bar.current.contains(e.target)) return;
      touching = true;
      clearTimeout(timer); // if it's away, it stays away until the finger lifts
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length > 0) return; // another finger is still down
      touching = false;
      settle(); // momentum scroll after lifting keeps pushing this back via onScroll
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  return (
    <div
      ref={bar}
      role="region"
      aria-label="Contact Revved"
      className={cn(
        "lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-plum text-white shadow-[0_-8px_24px_rgba(21,11,18,0.3)] transition-transform duration-300 ease-out motion-reduce:transition-none",
        hidden && "pointer-events-none translate-y-full"
      )}
    >
      <div className="mx-auto grid max-w-xl grid-cols-[1fr_1.15fr_1.5fr] gap-2 px-3 pt-2.5 pb-[max(env(safe-area-inset-bottom),0.625rem)] min-[380px]:px-4">
        <CallLink className="min-h-[48px] gap-1.5 px-2 text-[15px] text-white">Call</CallLink>
        <EnquiryButton variant="secondary" icon className="min-h-[48px] gap-1.5 px-2 text-[15px] text-white">Quote</EnquiryButton>
        <EnquiryButton mode="book" className="min-h-[48px] px-2 text-[15px]">Book</EnquiryButton>
      </div>
    </div>
  );
}
