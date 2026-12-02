import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Band, BandHeader } from "./Band";
import { Offer } from "../../types";

// A quick look at the current offers. Each card opens that offer on the Offers page.
// Built to look right with one card or several: a scrolling row on phones, a grid on desktop.
const tagFor = (o: Offer) => (o.serviceSlugs.some((s) => s.includes("remap")) ? "Remaps" : "Car care");

export function OffersPreview({ offers }: { offers: Offer[] }) {
  if (offers.length === 0) return null;
  return (
    <Band id="offers" className="border-t border-line">
      <BandHeader eyebrow="Offers" title="Current offers." />
      <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3 lg:gap-5 [scrollbar-width:none]">
        {offers.map((o) => (
          <li key={o.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
            <Link
              href={`/offers#${o.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-plum p-6 text-white transition-transform hover:-translate-y-1 sm:p-7"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="rounded-sm bg-white/15 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.16em]">{tagFor(o)}</span>
                {o.saving && (
                  <span className="-rotate-3 rounded-[4px] bg-plate px-2.5 py-1 font-display text-[18px] uppercase leading-none text-ink">{o.saving.headline}</span>
                )}
              </span>
              <span className="mt-6 block text-[24px] font-bold leading-tight tracking-[-0.015em]">{o.title}</span>
              {o.tagline && <span className="mt-2 block text-[15px] leading-relaxed text-white/75">{o.tagline}</span>}
              <span className="mt-auto flex items-end justify-between gap-4 pt-8">
                <span>
                  {o.price && <span className="block font-display text-[44px] leading-none">£{o.price.amount}</span>}
                  {o.saving && <span className="mt-1 block text-[13px] text-white/60">Instead of {o.saving.separately}</span>}
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-plate">
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span className="sr-only">See the offer</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}
