import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BandHeader } from "./Band";
import { GainsByReg } from "./BundleOffer";
import { performanceTrustLine } from "../../data/performance";

// Home page Performance: the one dark section, kept short. What a remap does, the price, and the
// plate to type your reg into. Offers have their own section after it.
export function PerformanceSection() {
  return (
    <section id="performance" className="relative isolate overflow-hidden bg-dark py-16 text-cream lg:py-24">
      {/* Oversized outlined word behind the heading. Static. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 top-6 -z-10 select-none whitespace-nowrap font-display text-[clamp(4.5rem,19vw,17rem)] uppercase leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,213,0,0.12)] lg:top-10"
      >
        Performance
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-8 lg:px-12">
        <BandHeader
          tone="dark"
          className="pt-[clamp(2.5rem,10vw,7rem)]"
          eyebrow="Performance"
          title="More from your car."
          aside="ECU and gearbox remapping at your door, by an authorised agent of Top Gear Tuning."
        />

        <ul className="-mt-2 mb-10 flex flex-wrap gap-x-7 gap-y-2 text-[13px] font-bold uppercase tracking-[0.14em] text-white/85 lg:mb-12">
          {performanceTrustLine.map((t) => (
            <li key={t} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-plate" aria-hidden="true" />{t}</li>
          ))}
        </ul>

        {/* One line on what a remap does, the price, and the plate: type your reg. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="max-w-md text-[17px] leading-relaxed text-white/80">
              A remap re-tunes the engine&apos;s software for more power and torque, done at your door with the car where it&apos;s parked.
            </p>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/60">Stage 1 from</span>
              <span className="font-display text-[56px] leading-none text-plate">£250</span>
            </p>
            <Link href="/performance" className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-plate underline-offset-4 hover:underline">
              See all remaps and prices <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <GainsByReg />
        </div>
      </div>
    </section>
  );
}
