import { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getCareCategory } from "../../data/care";
import { site } from "../../data/site";
import { absoluteUrl, areaServedLd, providerLd } from "../../lib/seo";
import { getWhatsAppNumber } from "../../lib/whatsapp";
import { cn } from "../../lib/utils";
import { TrackView } from "../../components/analytics/TrackView";
import { PageHero, HeroPriceBox } from "../../components/sections/PageHero";
import { Band, BandHeader, cardClass } from "../../components/sections/Band";
import { FaqSection, FinalCall } from "../../components/sections/shared";
import { EnquiryButton } from "../../components/enquiry/EnquiryButton";
import { JsonLd } from "../../components/ui/JsonLd";

// Its own page because "mobile dpf cleaning" is searched far more than anything else we do and few
// strong sites compete for it (Semrush UK, Dec 2026). About cleaning only: the filter stays in the car.
const job = getCareCategory("servicing")!.jobs.find((j) => j.id === "dpf-service")!;
const description = `Mobile DPF cleaning at your home or work across East London & Essex, ${job.price}. Diagnostics, clean, forced regeneration and road test included.`;

export const metadata: Metadata = {
  title: "Mobile DPF Cleaning, East London & Essex",
  description,
  alternates: { canonical: "/dpf-cleaning" },
};

const signs = [
  { title: "The DPF light stays on", text: "Even after a long, steady drive." },
  { title: "Limp mode", text: "The car holds back its power to protect the engine." },
  { title: "Regenerations keep happening", text: "The fan runs after you park, or the idle sits higher than usual." },
  { title: "Using more fuel", text: "With no change in how or where you drive." },
];

const faqs = [
  { question: "How much does mobile DPF cleaning cost?", answer: `${job.price}. That covers the diagnostics, soot and filter check, clean, forced regeneration, sensor checks, adaptations reset and a road test, at your home or work.` },
  { question: "Will cleaning definitely fix it?", answer: "Not always. If a sensor, injector or another fault is filling the filter, that has to be fixed or the light will return. A filter that's damaged or full of ash may need replacing. That's why we start with diagnostics." },
  { question: "What is a forced regeneration?", answer: "It's when a diagnostic tool tells the car to heat the filter and burn off the soot, instead of waiting for a long drive to do it. The exhaust gets very hot, so the car needs to be outdoors, away from anything that could burn." },
  { question: "Can I keep driving with the DPF light on?", answer: "For a short while, if it's the only light and the car drives normally. A steady run at higher speed may clear it. If more lights come on or the power drops, stop putting miles on it and get it checked." },
  { question: "Do you take the filter out for good?", answer: "No. This is a clean, and the filter stays on the car. A road car that left the factory with a DPF will fail its MOT if the filter has been taken out." },
  { question: "Do you clean DPFs on vans?", answer: "Yes. Send us the reg and tell us which lights are on, and we'll confirm the price before we book." },
];

export default function DpfCleaningPage() {
  return (
    <>
      <TrackView event="service_view" properties={{ service: "dpf-cleaning" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "name": "Mobile DPF cleaning", "serviceType": "DPF cleaning", "description": description, "url": absoluteUrl("/dpf-cleaning"), "provider": providerLd(site.name, getWhatsAppNumber()), "areaServed": areaServedLd(), "offers": { "@type": "Offer", "price": Number(job.price.replace(/[^0-9.]/g, "")), "priceCurrency": "GBP" } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": absoluteUrl("/") },
        { "@type": "ListItem", "position": 2, "name": "Servicing", "item": absoluteUrl("/servicing") },
        { "@type": "ListItem", "position": 3, "name": "DPF cleaning", "item": absoluteUrl("/dpf-cleaning") },
      ] }} />

      <PageHero
        crumb="DPF cleaning"
        parents={[{ label: "Servicing", href: "/servicing" }]}
        chip={site.serviceAreaSummary}
        title="Mobile DPF cleaning."
        intro={<p>DPF light on, or a diesel that&apos;s lost its power? We find out why the filter is blocked, then clean it where the car is parked.</p>}
        aside={<HeroPriceBox label="DPF cleaning" price={job.price} note="Diagnostics, clean, forced regeneration and road test."><EnquiryButton choice={job.id} className="min-h-[52px]" /></HeroPriceBox>}
        promises={["Cause checked first", "Filter stays on the car", site.hoursDisplay]}
      />

      <Band>
        <BandHeader eyebrow="What's included" title={`All of this for ${job.price}.`} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {job.includes!.map((item) => (
            <li key={item} className={cn(cardClass.cream, "flex items-start gap-3 p-5 text-[16px]")}>
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Band>

      <Band className="border-t border-line">
        <BandHeader eyebrow="Signs" title="Is your DPF blocked?" />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {signs.map((s) => (
            <li key={s.title} className="border-t border-line pt-5">
              <h3 className="text-[20px] font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[42rem] text-[17px] leading-[1.7] text-ink/85">
          Short trips are the usual cause: the exhaust never gets hot enough to burn the soot away. Our guide to the{" "}
          <Link href="/guides/dpf-warning-light" className="font-semibold text-plum underline underline-offset-4">DPF warning light</Link>{" "}
          covers what to try yourself first.
        </p>
      </Band>

      <FaqSection title="DPF questions." items={faqs} />
      <FinalCall choice={job.id} />
    </>
  );
}
