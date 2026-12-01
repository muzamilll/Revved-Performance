"use client";

import * as React from "react";
import { ArrowRight, FileText } from "lucide-react";
import { useMyReg } from "../../lib/my-reg";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { cn } from "../../lib/utils";

// The reveal: what lands on WhatsApp when the remap is done. Messages arrive one by one when the
// phone scrolls into view; the figures fill in last. Reduced motion shows it all at once.
const DEFAULT_FILES = [{ title: "Before and after", sub: "Your car\u2019s figures" }, { title: "Health report", sub: "Before and after" }];

export function RevealPhone({ car, bhp, nm, photo, files }: { car: string; bhp?: [number, number]; nm?: [number, number]; photo?: string; files?: { title: string; sub: string }[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [step, setStep] = React.useState(0);
  const myReg = useMyReg();

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (still) { setStep(9); return; }
      [1, 2, 3, 4, 5, 6].forEach((n, i) => timers.push(setTimeout(() => setStep(n), 300 + i * 900 + (n === 6 ? 700 : 0))));
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  const show = (n: number) => cn("transition-all duration-500 ease-out", step >= n ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0");
  const bar = (v: [number, number]) => (step >= 3 ? `${(v[1] / (v[1] * 1.08)) * 100}%` : `${(v[0] / (v[1] * 1.08)) * 100}%`);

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
        <div className={cn("flex flex-col gap-2 px-2.5 py-3 text-[13.5px] leading-snug", bhp && nm ? "min-h-[27rem]" : "min-h-[15rem]")}>
          {photo && (
            <div className={cn("max-w-[78%] self-start overflow-hidden rounded-2xl rounded-bl-md bg-white p-1 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(1))}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt={`The ${car} on the day`} className="aspect-[4/3] w-full rounded-xl object-cover" />
            </div>
          )}
          <p className={cn("max-w-[86%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(2))}>
            {bhp && nm ? <>All done. Here&apos;s what your {car} gained:</> : files ? <>All done. Here&apos;s what we did:</> : <>All done. Here&apos;s your before and after:</>}
          </p>
          {!(bhp && nm) && (files ?? DEFAULT_FILES).slice(0, 1).map((f) => (
            <div key={f.title} className={cn("flex max-w-[86%] items-center gap-3 self-start rounded-2xl rounded-bl-md bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(3))}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-plate text-ink"><FileText className="h-5 w-5" aria-hidden="true" /></span>
              <span className="flex flex-col"><span className="font-semibold">{f.title}</span><span className="text-[12px] text-ink-soft">{f.sub}</span></span>
            </div>
          ))}
          {bhp && nm && (
          <div className={cn("max-w-[92%] self-start rounded-2xl rounded-bl-md bg-white p-3 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(2))}>
            {([["Power", bhp, "bhp"], ["Torque", nm, "Nm"]] as const).map(([label, v, unit]) => {
              const [a, b] = v as [number, number];
              return (
                <div key={label as string} className="py-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft">{label as string}</span>
                    <span className="font-semibold">{a} → <b>{b}</b> {unit as string}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-plum transition-[width] duration-[1200ms] ease-out" style={{ width: bar(v as [number, number]) }} />
                  </div>
                  <span className={cn("mt-1 inline-block rounded-sm bg-plate px-1.5 text-[12px] font-bold transition-opacity duration-500", step >= 3 ? "opacity-100" : "opacity-0")}>+{b - a} {unit as string}</span>
                </div>
              );
            })}
          </div>
          )}
          <div className={cn("flex max-w-[86%] items-center gap-3 self-start rounded-2xl rounded-bl-md bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(4))}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-plum/10 text-plum"><FileText className="h-5 w-5" aria-hidden="true" /></span>
            <span className="flex flex-col"><span className="font-semibold">Health report</span><span className="text-[12px] text-ink-soft">Before and after</span></span>
          </div>
          <p className={cn("max-w-[86%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(5))}>
            Your original file is saved too, if you ever want it back.
          </p>
          {/* The last message is about them: their own plate once they've typed it anywhere on the site */}
          <div className={cn("mt-1 max-w-[90%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.08)]", show(6))}>
            {myReg ? (
              <>
                <span className="flex items-center gap-2">
                  <span className="inline-flex overflow-hidden rounded-[3px] border border-ink font-display text-[15px] leading-none">
                    <span className="bg-[#1E4FB0] px-1 pb-0.5 pt-1 text-[8px] font-sans font-bold text-white">UK</span>
                    <span className="bg-plate px-1.5 pb-0.5 pt-1 tracking-[0.05em]">{myReg}</span>
                  </span>
                  <span className="font-semibold">is next.</span>
                </span>
                <a
                  href={buildWhatsAppUrl(`Hi Revved, what would my car gain from a remap? My reg is ${myReg}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-plum underline underline-offset-2"
                >
                  Get {myReg}&apos;s figures <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            ) : (
              <span><span className="font-semibold">Yours is next.</span> Type your reg into the plate below and we&apos;ll send its figures.</span>
            )}
          </div>
        </div>
      </div>
      <figcaption className="mt-2.5 text-center text-[12px] text-white/65">{bhp ? <>Illustrative. Figures from a real {car} job.</> : "Illustrative."}</figcaption>
    </figure>
  );
}
