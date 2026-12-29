import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getTown, towns } from "../../../data/towns";
import { site } from "../../../data/site";
import { absoluteUrl, providerLd } from "../../../lib/seo";
import { getWhatsAppNumber } from "../../../lib/whatsapp";
import { cn } from "../../../lib/utils";
import { TrackView } from "../../../components/analytics/TrackView";
import { PageHero, HeroPriceBox } from "../../../components/sections/PageHero";
import { Band, BandHeader, cardClass, cardInteractive } from "../../../components/sections/Band";
import { CarePrices } from "../../../components/sections/CarePrices";
import { FaqSection, FinalCall } from "../../../components/sections/shared";
import { EnquiryButton } from "../../../components/enquiry/EnquiryButton";
import { JsonLd } from "../../../components/ui/JsonLd";

type Props = { params: Promise<{ town: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return towns.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const town = getTown((await params).town);
  if (!town) return {};
  return {
    title: `Mobile Mechanic ${town.name}: Servicing, Brakes & Batteries`,
    description: `Mobile mechanic in ${town.name} (${town.postcodes}). Interim service £129, front brake pads from £109, batteries and diagnostics at your home or work.`,
    alternates: { canonical: `/mobile-mechanic/${town.slug}` },
  };
}

export default async function TownPage({ params }: Props) {
  const town = getTown((await params).town);
  if (!town) notFound();
  const path = `/mobile-mechanic/${town.slug}`;
  const facts = [
    { label: "Postcodes", value: town.postcodes },
    { label: "From Ilford", value: town.miles === 0 ? "The centre of our area" : `About ${town.miles} ${town.miles === 1 ? "mile" : "miles"}` },
    { label: "Also covered", value: town.nearby.join(", ") },
    { label: "London ULEZ", value: town.ulez ? "Inside the zone" : "Outside the zone" },
  ];

  return (
    <>
      <TrackView event="service_view" properties={{ service: `mobile-mechanic-${town.slug}` }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "name": `Mobile mechanic in ${town.name}`, "serviceType": "Mobile mechanic", "description": town.intro, "url": absoluteUrl(path), "provider": providerLd(site.name, getWhatsAppNumber()), "areaServed": { "@type": "Place", "name": town.name } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": absoluteUrl("/") },
        { "@type": "ListItem", "position": 2, "name": "Mobile mechanic", "item": absoluteUrl("/mobile-mechanic") },
        { "@type": "ListItem", "position": 3, "name": town.name, "item": absoluteUrl(path) },
      ] }} />

      <PageHero
        crumb={town.name}
        parents={[{ label: "Mobile mechanic", href: "/mobile-mechanic" }]}
        chip={site.hoursDisplay}
        title={`Mobile mechanic in ${town.name}.`}
        intro={<p>{town.intro}</p>}
        aside={<HeroPriceBox label="Interim service" price="£129" note="For most cars: parts, labour and the visit."><EnquiryButton className="min-h-[52px]" /></HeroPriceBox>}
      />

      <Band>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="text-[clamp(1.75rem,6vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]">{town.local.title}</h2>
            {town.local.body.map((p) => (
              <p key={p.slice(0, 30)} className="mt-4 max-w-[38rem] text-[17px] leading-[1.7] text-ink/85">{p}</p>
            ))}
          </div>
          <dl className={cn(cardClass.cream, "self-start px-6")}>
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line py-4 first:border-t-0">
                <dt className="text-[13px] text-ink-soft">{f.label}</dt>
                <dd className="mt-0.5 text-[16px] font-semibold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <CarePrices title={`Prices in ${town.name}.`} />
      <FaqSection title={`${town.name}: your questions.`} items={town.faqs} />

      <Band className="border-t border-line">
        <BandHeader eyebrow="Nearby" title="Around you." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {town.neighbours.map((slug) => getTown(slug)!).map((n) => (
            <li key={n.slug}>
              <Link href={`/mobile-mechanic/${n.slug}`} className={cn(cardClass.cream, cardInteractive, "group flex min-h-[72px] items-center justify-between gap-4 px-5 py-4 text-[17px] font-semibold hover:border-ink/40")}>
                {n.name}
                <ArrowRight className="h-5 w-5 shrink-0 text-ink-soft" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Band>
      <FinalCall />
    </>
  );
}
