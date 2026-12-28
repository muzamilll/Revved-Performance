import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { areas, areaTowns } from "../../../data/areas";
import { careCategories } from "../../../data/care";
import { site } from "../../../data/site";
import { absoluteUrl, getSiteUrl } from "../../../lib/seo";
import { getWhatsAppNumber } from "../../../lib/whatsapp";
import { PageHero } from "../../../components/sections/PageHero";
import { Band, BandHeader, cardClass, cardInteractive } from "../../../components/sections/Band";
import { CareIcon } from "../../../components/sections/CareIcon";
import { EnquiryButton } from "../../../components/enquiry/EnquiryButton";
import { FaqSection, FinalCall } from "../../../components/sections/shared";
import { cn } from "../../../lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) return {};
  return { title: { absolute: `${area.seoTitle} | Revved` }, description: area.seoDescription, alternates: { canonical: `/areas/${area.slug}` } };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) notFound();
  const towns = areaTowns(area);
  const others = areas.filter((a) => a.slug !== area.slug);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": `Mobile mechanic in ${area.name}`,
      "serviceType": "Mobile mechanic",
      "description": area.seoDescription,
      "url": absoluteUrl(`/areas/${area.slug}`),
      "provider": { "@type": "AutomotiveBusiness", "@id": `${getSiteUrl()}/#business`, "name": site.name, "telephone": `+${getWhatsAppNumber()}`, "url": getSiteUrl() },
      "areaServed": towns.map((name) => ({ "@type": "Place", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": absoluteUrl("/") },
        { "@type": "ListItem", "position": 2, "name": "Areas we cover", "item": absoluteUrl("/areas") },
        { "@type": "ListItem", "position": 3, "name": area.name, "item": absoluteUrl(`/areas/${area.slug}`) },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        crumb={area.name}
        parents={[{ label: "Areas", href: "/areas" }]}
        chip={site.hoursDisplay}
        title={<>Mobile mechanic in {area.name}</>}
        intro={<><p>{area.intro}</p><EnquiryButton className="mt-6 min-h-[52px] px-7" /></>}
      />

      <Band>
        <BandHeader eyebrow="What we do" title="At your door." aside="Every price is confirmed from your reg before we book." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {[...careCategories.map((c) => ({ icon: c.slug, href: `/${c.slug}`, name: c.name, price: c.cardPrice })), { icon: null, href: "/performance", name: "Remaps", price: "From £250" }].map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={cn(cardClass.cream, cardInteractive, "group flex h-full min-h-[88px] items-center gap-4 px-5 py-4 hover:border-ink/40")}>
                {s.icon && <CareIcon slug={s.icon} className="h-8 w-8 shrink-0 text-plum" />}
                <span className="flex flex-1 flex-col">
                  <span className="text-[17px] font-semibold tracking-[-0.01em]">{s.name}</span>
                  <span className="text-[14px] text-ink-soft">{s.price}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-ink-soft lg:hidden" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Band className="border-t border-line">
        <BandHeader eyebrow="Good to know" title={`Cars in ${area.name}.`} />
        <ul className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          {area.notes.map((n) => (
            <li key={n.title}>
              <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.01em]">{n.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{n.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band className="border-t border-line">
        <h2 className="text-[clamp(1.5rem,5vw,1.875rem)] font-semibold tracking-[-0.015em]">Towns we cover in {area.name}</h2>
        <ul className="mt-5 flex flex-wrap gap-x-1.5 gap-y-2">
          {towns.map((t) => <li key={t} className="rounded-full border border-line bg-white px-3 py-1.5 text-[14px]">{t}</li>)}
        </ul>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">Not listed, but nearby? We cover anywhere within 20 miles of Ilford. Ask us on WhatsApp.</p>
      </Band>

      <FaqSection title="Your questions." items={area.faqs} />

      <Band className="border-t border-line">
        <h2 className="text-[clamp(1.5rem,5vw,1.875rem)] font-semibold tracking-[-0.015em]">Other areas</h2>
        <ul className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
          {others.map((a) => (
            <li key={a.slug}><Link href={`/areas/${a.slug}`} className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-plum underline underline-offset-4 hover:text-ink">{a.name}</Link></li>
          ))}
        </ul>
      </Band>
      <FinalCall />
    </>
  );
}
