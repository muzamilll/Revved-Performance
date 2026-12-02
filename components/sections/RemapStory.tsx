import Link from "next/link";
import { ArrowRight, BatteryCharging, Check, CircleCheckBig, Cog, Cpu, HardDriveDownload, MemoryStick, ScanLine, Wrench, X } from "lucide-react";
import { Band, BandHeader } from "./Band";
import { RevealPhone } from "./RevealPhone";
import { PlateInput } from "./PlateInput";
import { cn } from "../../lib/utils";
import { DayStep, RemapStory } from "../../data/remapStories";

// A remap page told as a story: what it is, whether it suits your car, how the day goes,
// a real result, and then the reveal: what lands on your phone when it's done.

export function PlainEnglish({ story }: { story: RemapStory }) {
  return (
    <Band>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
        <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plum">In plain English</p>
        <div className="max-w-2xl">
          <p className="font-accent text-[clamp(1.6rem,3.6vw,2.4rem)] italic leading-[1.2] text-ink">{story.lead}</p>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
            {story.plain.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>
      </div>
    </Band>
  );
}

export function RightForYou({ story }: { story: RemapStory }) {
  return (
    <Band className="border-t border-line">
      <BandHeader eyebrow="Is it right for my car?" title="Who it suits, and who it doesn't." />
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-plum">A good fit</p>
          <ul className="mt-4 space-y-3">
            {story.goodFor.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[16px] leading-snug">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-plum text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-cream p-6 sm:p-7">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-ink-soft">Not the right job</p>
          <ul className="mt-4 space-y-3">
            {story.notFor.map((t) => (
              <li key={t.text} className="flex items-start gap-3 text-[16px] leading-snug text-ink-soft">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink/10 text-ink"><X className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span>
                <span>
                  {t.text}
                  {t.href && (
                    <> <Link href={t.href} className="font-semibold text-ink underline underline-offset-4 hover:text-plum">{t.link}</Link>.</>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}

const ICONS = { scan: ScanLine, wrench: Wrench, save: HardDriveDownload, battery: BatteryCharging, chip: Cpu, ecu: MemoryStick, gearbox: Cog, check: CircleCheckBig };

const DAY: DayStep[] = [
  { icon: "scan", title: "Health check", text: "We scan the car on our diagnostic tool first. If anything's wrong, you hear it before anything changes." },
  { icon: "wrench", title: "Hardware check", text: "A look over the engine and the parts a remap leans on." },
  { icon: "save", title: "Your original file, saved", text: "The car's software is backed up, so it can always go back to standard." },
  { icon: "battery", title: "Power kept steady", text: "A battery support unit holds the voltage steady while the file is written." },
  { icon: "chip", title: "The remap", text: "Your Top Gear Tuning file is written to the ECU and checked." },
];
const COUNT = ["", "One step", "Two steps", "Three steps", "Four steps", "Five steps", "Six steps"];
const COLS: Record<number, string> = { 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5", 6: "md:grid-cols-3 lg:grid-cols-6" };

export function OnTheDay({ story }: { story: RemapStory }) {
  const steps = story.steps ?? DAY;
  return (
    <section className="relative isolate overflow-hidden bg-dark py-16 text-cream lg:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-8 lg:px-12">
        <BandHeader tone="dark" eyebrow="On the day" title={story.dayTitle ?? `${COUNT[steps.length]}. No shortcuts.`} />
        <ol className={cn("grid gap-3 md:gap-4", COLS[steps.length])}>
          {steps.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} className="relative flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:flex-col md:gap-3 md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-plate text-ink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-[15px] tracking-[0.08em] text-white/50">0{i + 1}</span>
                  <span className="text-[18px] font-bold leading-snug">{s.title}</span>
                  <span className="mt-1 text-[14.5px] leading-relaxed text-white/70">{s.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 text-[15px] text-white/60">Then one more thing, and it&apos;s our favourite part.</p>
      </div>
    </section>
  );
}

export function TheReveal({ story }: { story: RemapStory }) {
  const r = story.result;
  return (
    <section className="relative isolate overflow-hidden bg-plum py-16 text-white lg:py-24">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-20 lg:px-12">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">When it&apos;s done</p>
          <h2 className="mt-3 font-display text-[clamp(2.6rem,7vw,5rem)] uppercase leading-[0.92]">
            The proof lands<br />on your phone.
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/85">
            {story.revealText ?? "Your car\u2019s before and after figures, and its health report, sent to you on WhatsApp. Not a promise of what it might do: what it did."}
          </p>
          {r?.review && (
            <figure className="mt-10 max-w-md border-l-2 border-plate pl-5">
              <blockquote className="font-accent text-[20px] italic leading-snug">&ldquo;{r.review.quote}&rdquo;</blockquote>
              <figcaption className="mt-2 text-[14px] font-semibold text-white/70">{r.review.firstName} · {r.review.job}</figcaption>
            </figure>
          )}
        </div>
        <RevealPhone car={r?.car ?? "your car"} bhp={r?.bhp} nm={r?.nm} photo={r?.photo} files={story.revealFiles} />
      </div>
    </section>
  );
}

export function GoodToKnow({ story }: { story: RemapStory }) {
  return (
    <section className="bg-dark py-16 text-cream lg:py-24">
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div>
          <BandHeader tone="dark" eyebrow="Good to know" title="The small print, upfront." className="mb-6 lg:mb-8" />
          <ul className="space-y-4">
            {story.goodToKnow.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[16px] leading-relaxed text-white/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-plate" aria-hidden="true" />{t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/12 p-6 sm:p-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plate">Your car</p>
          <h3 className="mt-2 font-display text-[clamp(2rem,4.5vw,2.75rem)] uppercase leading-[0.95]">What would yours gain?</h3>
          <PlateInput className="mt-6" />
          <Link href="/offers" className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-plate underline-offset-4 hover:underline">
            Gearbox too? See the bundle <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
