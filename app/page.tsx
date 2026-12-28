import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { site } from "../data/site";
import { services } from "../data/services";
import { offers } from "../data/offers";
import { faqs } from "../data/faqs";
import { careCategories } from "../data/care";
import { absoluteUrl, areaServedLd, getSiteUrl } from "../lib/seo";
import { getWhatsAppNumber } from "../lib/whatsapp";
import { getOffersForDisplay } from "../lib/offers";

import { Container } from "../components/layout/layout-primitives";
import { EnquiryButton } from "../components/enquiry/EnquiryButton";
import { FaqSection, FinalCall } from "../components/sections/shared";
import { CareServices, JumpStart, RecentWork } from "../components/sections/home";
import { AreasCovered, ChatStrip } from "../components/sections/personality";
import { InkScene } from "../components/sections/ink-hero/InkScene";
import { RouteIcon } from "../components/sections/RouteIcon";
import { PerformanceSection } from "../components/sections/PerformanceSection";
import { OffersPreview } from "../components/sections/OffersPreview";

export const metadata: Metadata = {
  title: {
    absolute: site.homeTitle,
  },
  description: site.homeDescription,
  alternates: { canonical: "/" },
};


const routes = [
  {
    href: "#services",
    eyebrow: "Car care",
    title: "Servicing, brakes, batteries",
    text: "And diagnostics. Done where it\u2019s parked.",
    icon: "care" as const,
  },
  {
    href: "#performance",
    eyebrow: "Performance",
    title: "Stage 1 remaps from £250",
    text: "Engine + gearbox together saves £71.",
    icon: "performance" as const,
  },
];

export default function Home() {
  // The featured offer is always a published one, never a preview-only proposal
  const liveOffers = getOffersForDisplay(offers).filter((o) => o.status === "active" && o.kind !== "included");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": `${getSiteUrl()}/#business`,
    "name": site.name,
    "url": getSiteUrl(),
    "logo": absoluteUrl("/images/revved-logo.png"),
    "image": absoluteUrl("/images/revved-logo.png"),
    "email": site.social.email,
    "legalName": site.company.legalName,
    // Mobile business: town only, no street address (registered office is not a trading address)
    "address": {
      "@type": "PostalAddress",
      "addressLocality": site.baseTown,
      "addressCountry": "GB"
    },
    "telephone": `+${getWhatsAppNumber()}`,
    "priceRange": "££",
    "areaServed": areaServedLd(),
    "sameAs": [site.social.instagram, site.social.facebook].filter(Boolean),
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": site.openingHours.days,
      "opens": site.openingHours.opens,
      "closes": site.openingHours.closes
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Mobile car care and performance tuning",
      "itemListElement": [
        ...careCategories.map(c => ({
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": c.name, "url": absoluteUrl(`/${c.slug}`) }
        })),
        ...services
          .filter(s => s.status === "active" && s.indexable && s.price)
          .map(s => ({
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": s.name, "url": absoluteUrl(s.category === "ecu-remapping" ? `/performance/${s.slug}` : "/diagnostics") },
            "price": s.price!.amount,
            "priceCurrency": "GBP"
          }))
      ]
    }
  };

  // FAQ markup mirrors the questions rendered on the page, word for word
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer }
    }))
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Opening: what we do and where, over one drawn scene that tells the rest without words */}
      <section className="ink-hero relative isolate overflow-hidden bg-[#F6F4F0] text-ink">
        <Container className="relative z-10 pt-7 lg:pt-[min(9vh,72px)]">
          <h1 className="ink-title">Your car, sorted where it&rsquo;s parked.</h1>
          <p className="mt-3 text-[20px] font-medium leading-snug tracking-[-0.01em] lg:mt-4 lg:text-[24px]">You get on with your day.</p>
          <p className="mt-2 max-w-[25rem] text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">
            Your mobile mechanic for servicing, brakes, batteries, diagnostics and remaps. {site.hoursDisplay} across East London and Essex.
          </p>
          <EnquiryButton className="mt-5 min-h-[52px] px-7 text-[16px]" />
        </Container>
        <InkScene />
      </section>

      {/* Two clear routes in, on the light band */}
      <section className="bg-cream">
        <Container className="py-7 md:py-10">
          <ul className="grid gap-3.5 md:grid-cols-2 md:gap-5">
            {routes.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  className="group grid h-full grid-cols-[56px_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-line bg-white px-5 py-5 text-ink transition-[border-color,box-shadow] hover:border-ink hover:shadow-[0_14px_30px_-20px_rgba(0,0,0,0.35)] sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:gap-5 sm:px-6"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-cream sm:h-16 sm:w-16"><RouteIcon kind={r.icon} /></span>
                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-plum">{r.eyebrow}</span>
                    <span className="mt-0.5 block text-[20px] font-bold leading-tight tracking-[-0.01em] sm:text-[21px]">{r.title}</span>
                    <span className="mt-0.5 block text-[14.5px] text-ink-soft">{r.text}</span>
                  </span>
                  <span aria-hidden="true" className="hidden h-11 w-11 place-items-center rounded-full border-[1.5px] border-line transition-colors group-hover:border-plate group-hover:bg-plate sm:grid">
                    <ArrowRight className="h-[18px] w-[18px]" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CareServices />
      <JumpStart />
      <ChatStrip />


      <RecentWork />

      <PerformanceSection />
      <OffersPreview offers={liveOffers} />

      <AreasCovered />

      <FaqSection id="questions" title="Good to know." items={faqs} />

      <FinalCall skyline />
    </>
  );
}
