import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Band, BandHeader } from "./Band";
import { careCategories } from "../../data/care";
import { remapJobs } from "../../data/performance";

// The main jobs and prices, read from the one price list, each linking to its full page
const job = (id: string) => careCategories.flatMap((c) => c.jobs.map((j) => ({ ...j, href: `/${c.slug}` }))).find((j) => j.id === id)!;

export function CarePrices({ title, short }: { title: string; short?: boolean }) {
  const stage1 = remapJobs.find((j) => j.id === "stage-1-remap")!;
  const all = [
    ...["minor-service", "major-service", "brake-pads", "battery-replacement", "emergency-jump-start", "vehicle-diagnostics", "pre-purchase-inspection"].map(job),
    { ...job("dpf-service"), name: "DPF cleaning", href: "/dpf-cleaning" },
    { ...stage1, href: "/performance/stage-1-remap" },
  ].map((r) => (r.id === "pre-purchase-inspection" ? { ...r, href: "/diagnostics/pre-purchase-inspection" } : r));

  // Town pages show four everyday jobs and link to the full list
  const rows = short ? all.filter((r) => ["minor-service", "brake-pads", "battery-replacement", "vehicle-diagnostics"].includes(r.id)) : all;

  return (
    <Band id="prices">
      <BandHeader eyebrow="Jobs and prices" title={title} aside="Prices for most cars. Send your reg and we'll confirm yours before we book." />
      <ul className="border-b border-line">
        {rows.map((r) => (
          <li key={r.id} className="border-t border-line">
            <Link href={r.href} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 py-5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_auto_auto]">
              <span className="text-[18px] font-semibold tracking-[-0.01em] group-hover:underline underline-offset-4">{r.name}</span>
              <span className="order-last col-span-2 text-[15px] leading-relaxed text-ink-soft sm:order-none sm:col-span-1">{r.description}</span>
              <span className="justify-self-end whitespace-nowrap rounded-sm bg-plate px-2.5 py-1 text-[17px] font-bold leading-tight text-ink">{r.price}</span>
              <ArrowRight className="hidden h-5 w-5 text-ink-soft transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none sm:block" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      {short && (
        <Link href="/mobile-mechanic#prices" className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-plum underline underline-offset-4">
          All jobs and prices
        </Link>
      )}
    </Band>
  );
}
