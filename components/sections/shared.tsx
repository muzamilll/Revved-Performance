import * as React from "react";
import { BadgeCheck, ChevronDown, MapPin, MessageCircle } from "lucide-react";
import { EnquiryButton } from "../enquiry/EnquiryButton";
import { CallLink } from "../ui/actions";
import { Band, BandHeader, Eyebrow, Heading, cardClass } from "./Band";
import { Skyline } from "./personality";
import { howItWorks } from "../../data/care";
import { cn } from "../../lib/utils";

export { Eyebrow, Heading };

// The page's trust line (brief 5a): each landing page has its own, so the same promise
// isn't repeated everywhere. It sits along the bottom of the hero, divided by a hairline.
export function PromiseRow({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul
      aria-label="Our promises"
      className={cn("mt-10 flex flex-col gap-3 border-t border-white/15 pt-5 text-[12px] font-bold uppercase leading-snug tracking-[0.12em] text-white sm:flex-row sm:flex-wrap sm:gap-x-10 lg:mt-14 lg:pt-6", className)}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span aria-hidden="true" className="mt-[0.3em] h-1.5 w-1.5 shrink-0 rounded-full bg-plate" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function HowItWorks() {
  // Same look as the home page: three cards on a rail, an icon, the step, one short line.
  const icons = [MessageCircle, BadgeCheck, MapPin];
  return (
    <Band className="border-t border-line">
      <BandHeader eyebrow="How it works" title="From message to done." />
      <ol className="relative grid gap-3 lg:grid-cols-3 lg:gap-5">
        <span aria-hidden="true" className="absolute bottom-10 left-[27px] top-10 w-0 border-l-2 border-dashed border-plum/30 lg:hidden" />
        {howItWorks.map((item, i) => {
          const Icon = icons[i] ?? MapPin;
          return (
            <li key={item.title} className="relative flex items-center gap-4 rounded-2xl border border-line bg-white p-4 pr-5 sm:gap-5 lg:flex-col lg:items-start lg:p-7">
              <span className="relative grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-plum text-white ring-[6px] ring-white lg:h-11 lg:w-11 lg:ring-0">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-plum">Step {i + 1}</span>
                <span className="mt-0.5 text-[18px] font-bold leading-snug tracking-[-0.01em] sm:text-[19px]">{item.title}</span>
                <span className="mt-0.5 text-[15px] leading-snug text-ink-soft">{item.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </Band>
  );
}

// Questions. Native <details>, so it works without JavaScript; it animates open where supported.
export function FaqSection({
  id,
  title,
  items,
  tone = "cream",
}: {
  id?: string;
  title: string;
  items: { question: string; answer: string }[];
  tone?: "cream" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Band id={id} tone={tone} className={dark ? "border-t border-white/10" : "border-t border-line"}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-14">
        <div>
          <Eyebrow tone={tone}>Questions</Eyebrow>
          <Heading className="mt-3">{title}</Heading>
        </div>
        <div className={dark ? "border-b border-white/10" : "border-b border-line"}>
          {items.map((item) => (
            <details key={item.question} className={cn("group border-t", dark ? "border-white/10" : "border-line")}>
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold tracking-[-0.005em]">
                {item.question}
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color] duration-200 group-open:rotate-180 motion-reduce:transition-none",
                    dark ? "border-white/20 group-open:bg-white/10" : "border-line group-open:bg-plum group-open:text-white group-open:border-plum"
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </summary>
              <p className={cn("max-w-2xl pb-6 text-[15px] leading-relaxed", dark ? "text-white/75" : "text-ink-soft")}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  );
}

// Final call (plum). One of the two places Anton appears, with the hero.
export function FinalCall({ choice, skyline }: { choice?: string; skyline?: boolean }) {
  return (
    <Band tone="plum" className={cn("isolate overflow-hidden py-20 lg:py-28", skyline && "pb-[240px] sm:pb-[280px] lg:pb-[320px]")} style={skyline ? { backgroundImage: "linear-gradient(to bottom, #693C56 30%, #7E4767 100%)" } : undefined} backdrop={skyline ? <Skyline /> : undefined}>
      <div className="flex flex-col items-center text-center">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/70">Your day doesn&apos;t need a detour.</p>
        <h2 className="mt-4 font-display text-[clamp(2.25rem,calc((100vw-3rem)/6.75),7.5rem)] uppercase leading-[0.96] tracking-[0.005em]">
          We come to you.
        </h2>
        <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <EnquiryButton mode="book" choice={choice} className="w-full min-h-[56px] px-8 text-[16px] sm:w-auto" />
          <EnquiryButton variant="secondary" icon choice={choice} className="w-full min-h-[56px] gap-2 px-7 text-[16px] text-white sm:w-auto" />
        </div>
        <CallLink plain className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline" />
      </div>
    </Band>
  );
}
