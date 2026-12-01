"use client";

import * as React from "react";
import { Check, FileText } from "lucide-react";
import { cn } from "../../lib/utils";

// "You see everything": what a business gets on WhatsApp when a job is finished. Built on a real
// job (the Peugeot Partner van remap: photo and figures are real). Messages arrive one by one
// when the phone scrolls into view; reduced motion shows them all at once.
const CHECKS = ["Health check before", "Original software saved", "Stage 1 remap written", "Health check after"];

export function JobReportPhone() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (still) { setStep(9); return; }
      [1, 2, 3, 4, 5].forEach((n, i) => timers.push(setTimeout(() => setStep(n), 300 + i * 850)));
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  const show = (n: number) => cn("transition-all duration-500 ease-out", step >= n ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0");
  const bubble = "max-w-[88%] self-start rounded-2xl rounded-bl-md bg-white shadow-[0_1px_1px_rgba(0,0,0,0.08)]";

  return (
    <figure ref={ref} className="relative mx-auto w-full max-w-[22rem]">
      <div className="overflow-hidden rounded-[2.25rem] border-[6px] border-ink bg-[#EFE9E4] text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3 bg-dark px-4 pb-3 pt-4 text-white">
          <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/revved-logo-transparent.png" alt="" width={27} height={13} className="w-[27px]" />
          </span>
          <span className="flex flex-col">
            <span className="text-[15px] font-semibold leading-tight">Revved Performance</span>
            <span className="text-[12px] text-white/70">WhatsApp</span>
          </span>
        </div>
        <div className="flex min-h-[30rem] flex-col gap-2 px-2.5 py-3 text-[13.5px] leading-snug">
          <div className={cn(bubble, "max-w-[78%] overflow-hidden p-1", show(1))}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/work/peugeot-van.webp" alt="The Peugeot Partner van on the day of the job" className="aspect-[4/3] w-full rounded-xl object-cover" />
          </div>
          <p className={cn(bubble, "px-3 py-2", show(2))}>All done on the Partner van. Here&apos;s what we did:</p>
          <div className={cn(bubble, "w-full p-3", show(3))}>
            <ul className="flex flex-col gap-1.5">
              {CHECKS.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-plum text-white"><Check className="h-3 w-3" aria-hidden="true" /></span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-2.5 border-t border-ink/10 pt-2 font-semibold">75 → 115 bhp · 230 → 300 Nm</p>
          </div>
          <div className={cn(bubble, "flex items-center gap-3 px-3 py-2.5", show(4))}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-plate text-ink"><FileText className="h-5 w-5" aria-hidden="true" /></span>
            <span className="flex flex-col"><span className="font-semibold">Job report</span><span className="text-[12px] text-ink-soft">Photos, checks and what was done</span></span>
          </div>
          <p className={cn(bubble, "px-3 py-2", show(5))}>Back on the road. Anything else need looking at this week?</p>
        </div>
      </div>
    </figure>
  );
}
