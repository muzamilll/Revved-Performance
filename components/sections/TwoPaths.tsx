"use client";

import * as React from "react";
import { Car, Clock, MapPin, Truck, Wrench, Check, X } from "lucide-react";

// Business page hero: the same job, two ways. Top: the vehicle leaves your yard, waits for a slot,
// and you lose the day. Bottom: we come to you, it's done on site, you carry on.
// Plays when in view and loops while on screen. CSS transforms and opacity only.

const LOOP_MS = 9500;

type Step = { icon: React.ElementType; label: string };
const TODAY: Step[] = [
  { icon: Car, label: "Leaves your yard" },
  { icon: Clock, label: "Waits for a slot" },
  { icon: X, label: "Days lost" },
];
const REVVED: Step[] = [
  { icon: MapPin, label: "We come to you" },
  { icon: Wrench, label: "Done on site" },
  { icon: Check, label: "Back to work" },
];

function Lane({ kind, steps }: { kind: "today" | "revved"; steps: Step[] }) {
  const revved = kind === "revved";
  const Vehicle = revved ? Truck : Car;
  return (
    <div className={`tp-lane tp-${kind} relative flex flex-1 flex-col justify-center px-5 sm:px-7`}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${revved ? "text-plate" : "text-white/50"}`}>
            {revved ? "With Revved" : "Today"}
          </p>
          <p className={`mt-1 text-[13px] sm:text-[14px] ${revved ? "text-white/75" : "text-white/45"}`}>{revved ? "Back to work" : "Off the road"}</p>
        </div>
        {/* the big number: days off the road vs the same day */}
        <div className="relative h-[52px] min-w-[9.5rem] text-right font-display text-[48px] uppercase leading-none sm:h-[60px] sm:text-[56px]">
          {revved ? (
            <span className="tp-stamp absolute right-0 bottom-0 whitespace-nowrap text-plate">Same day</span>
          ) : (
            ["Day 1", "Day 2", "Day 3+"].map((d, i) => (
              <span key={d} className={`tp-day absolute right-0 bottom-0 whitespace-nowrap ${i === 2 ? "text-[#E5484D]" : "text-white/80"}`} style={{ "--d": i } as React.CSSProperties}>{d}</span>
            ))
          )}
        </div>
      </div>
      <div className="relative mt-5 h-[110px]">
        {/* the yard: always on the left */}
        <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-lg border border-white/20 bg-white/[0.06] text-[10px] font-bold uppercase tracking-[0.08em] text-white/70">
          Yard
        </span>
        {/* the road */}
        <span className={`absolute left-14 right-0 top-[23px] h-[2px] ${revved ? "bg-plum-tint/40" : "bg-white/15"}`} />
        <span className={`tp-road absolute left-14 right-0 top-[23px] h-[2px] ${revved ? "origin-right bg-plate" : "origin-left bg-white/40"}`} />
        {/* the vehicle rides a carrier the width of the road, so % moves are road lengths */}
        <span className="tp-carrier absolute left-14 right-0 top-[2px]">
          <span className={`block w-9 ${revved ? "-scale-x-100 text-plate" : "text-white/70"}`}>
            <Vehicle className="h-9 w-9" aria-hidden="true" />
          </span>
        </span>
        {/* the steps */}
        <ol className="absolute inset-x-0 top-[66px] grid grid-cols-3 gap-2">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.label} className="tp-step flex items-center gap-1.5" style={{ "--i": i } as React.CSSProperties}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${revved ? (i === 2 ? "bg-plate text-ink" : "bg-plum text-white") : i === 2 ? "bg-[#E5484D] text-white" : "bg-white/10 text-white/70"}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className={`text-[13px] leading-tight sm:text-[14.5px] ${revved ? "text-white" : "text-white/65"}`}>{s.label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function TwoPaths() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [run, setRun] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: the CSS shows the finished state
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !timer) {
          setRun((r) => r + 1);
          timer = setInterval(() => setRun((r) => r + 1), LOOP_MS);
        } else if (!visible && timer) {
          clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Today: the vehicle leaves your yard, waits for a slot, and is off the road for days. With Revved: we come to you, it's done on site the same day, and you're back to work."
      className={`two-paths hero-art relative flex aspect-[4/5] w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0E070B] ${run > 0 ? "is-playing" : ""}`}
    >
      <style>{CSS}</style>
      <div key={`a${run}`} className="flex flex-1 flex-col">
        <Lane kind="today" steps={TODAY} />
      </div>
      <div className="mx-5 h-px bg-white/10 sm:mx-7" />
      <div key={`b${run}`} className="flex flex-1 flex-col bg-[radial-gradient(ellipse_at_70%_60%,rgba(105,60,86,0.45),transparent_70%)]">
        <Lane kind="revved" steps={REVVED} />
      </div>
    </div>
  );
}

// Today runs first (0–3.6s), then With Revved (3.4–7s), then both rest.
const CSS = `
.two-paths .tp-step { opacity: 1; }
.two-paths .tp-road { transform: scaleX(1); }
.two-paths .tp-today .tp-carrier { transform: translateX(100%); opacity: 0; }
.two-paths .tp-revved .tp-carrier { transform: translateX(0); }
.two-paths .tp-day { opacity: 0; }
.two-paths .tp-day:last-child { opacity: 1; }
.two-paths .tp-stamp { opacity: 1; }

.two-paths.is-playing .tp-step { animation: tp-step .45s ease-out both; }
.two-paths.is-playing .tp-today .tp-step { animation-delay: calc(.9s + var(--i) * .9s); }
.two-paths.is-playing .tp-revved .tp-step { animation-delay: calc(4.6s + var(--i) * .7s); }

.two-paths.is-playing .tp-today .tp-road { animation: tp-road 2.6s cubic-bezier(.4,0,.6,1) .5s both; }
.two-paths.is-playing .tp-today .tp-carrier { animation: tp-leave 2.6s cubic-bezier(.5,0,.7,1) .5s both; }
.two-paths.is-playing .tp-revved .tp-road { animation: tp-road 1.2s cubic-bezier(.2,.7,.3,1) 3.5s both; }
.two-paths.is-playing .tp-revved .tp-carrier { animation: tp-arrive 1.2s cubic-bezier(.2,.7,.3,1) 3.5s both; }

.two-paths.is-playing .tp-day { animation: tp-day .8s ease-out calc(2.2s + var(--d) * .8s) both; }
.two-paths.is-playing .tp-day:last-child { animation: tp-day-last .5s ease-out 3.8s both; }
.two-paths.is-playing .tp-stamp { animation: tp-stamp .5s cubic-bezier(.2,1.4,.4,1) 5.6s both; }
@keyframes tp-day { 0% { opacity: 0; transform: translateY(10px); } 25%, 75% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-10px); } }
@keyframes tp-day-last { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes tp-stamp { from { opacity: 0; transform: scale(1.35) rotate(-4deg); } to { opacity: 1; transform: none; } }
@keyframes tp-step { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes tp-road { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes tp-leave { 0% { transform: translateX(0); opacity: 1; } 75% { opacity: 1; } 100% { transform: translateX(100%); opacity: 0; } }
@keyframes tp-arrive { from { transform: translateX(100%); } to { transform: translateX(0); } }
`;
