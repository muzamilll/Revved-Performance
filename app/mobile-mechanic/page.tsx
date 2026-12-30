import { Metadata } from "next";
import { site } from "../../data/site";
import { regions } from "../../data/locations";
import { townPages } from "../../data/towns";
import { absoluteUrl, areaServedLd, providerLd } from "../../lib/seo";
import { getWhatsAppNumber } from "../../lib/whatsapp";
import { TrackView } from "../../components/analytics/TrackView";
import { PageHero, HeroPriceBox } from "../../components/sections/PageHero";
import { Band, BandHeader } from "../../components/sections/Band";
import { CarePrices } from "../../components/sections/CarePrices";
import { RegionList } from "../../components/sections/RegionList";
import { FaqSection, FinalCall, HowItWorks } from "../../components/sections/shared";
import { EnquiryButton } from "../../components/enquiry/EnquiryButton";
import { JsonLd } from "../../components/ui/JsonLd";

const title = "Mobile Mechanic, East London & Essex";
const description = "Mobile mechanic for East London & Essex. Interim service £129, full service £169, brake pads from £109, batteries and diagnostics. 7am to midnight.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/mobile-mechanic" } };

const faqs = [
  { question: "What can a mobile mechanic do at my home?", answer: "We do interim and full services, front brake pads, batteries, jump-starts, DPF cleaning, diagnostic checks and ECU remaps where the car is parked. If a job needs a ramp or a workshop, we'll tell you before you book." },
  { question: "How much does a mobile mechanic cost?", answer: "With us, an interim service is £129, a full service £169, front brake pads from £109, a fitted stop-start battery £219 and a full vehicle health check £75. Those are the prices for most cars, and we confirm yours from the reg." },
  { question: "How far do you travel?", answer: "Anywhere within 20 miles of Ilford. That covers East London, much of South and West Essex, and parts of Hertfordshire and Kent. Further out, ask us on WhatsApp." },
  { question: "What do you need from me?", answer: "Your reg, your postcode, what the car needs and where it's parked. On the day we need the key and enough space to work." },
  { question: "What if you find something else wrong?", answer: "We show you and give you a price. Nothing extra is done without your OK." },
];

export default function MobileMechanicPage() {
  return (
    <>
      <TrackView event="service_view" properties={{ service: "mobile-mechanic" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "name": "Mobile mechanic", "serviceType": "Mobile mechanic", "description": description, "url": absoluteUrl("/mobile-mechanic"), "provider": providerLd(site.name, getWhatsAppNumber()), "areaServed": areaServedLd() }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": absoluteUrl("/") },
        { "@type": "ListItem", "position": 2, "name": "Mobile mechanic", "item": absoluteUrl("/mobile-mechanic") },
      ] }} />

      <PageHero
        crumb="Mobile mechanic"
        image={{ name: "servicing-still", alt: "Oil and filters ready for a car service" }}
        chip={site.hoursDisplay}
        title="Mobile mechanic, East London and Essex."
        intro={<p>Servicing, brakes, batteries and diagnostics at your home or work. You know the price before we book.</p>}
        aside={<HeroPriceBox label="Interim service" price="£129" note="For most cars: parts, labour and the visit."><EnquiryButton className="min-h-[52px]" /></HeroPriceBox>}
        promises={["Price agreed first", "Home or work", "Within 20 miles of Ilford"]}
      />

      <CarePrices title="What we do at your door." />
      <HowItWorks />

      <Band id="areas" className="border-t border-line">
        <BandHeader eyebrow="Areas" title="Find your town." aside="Tap a highlighted town for local details. We cover the others just the same." />
        <RegionList regions={[{ name: "Ilford", towns: ["Ilford"] }, ...regions]} links={townPages} />
      </Band>

      <FaqSection title="Before you book." items={faqs} />
      <FinalCall />
    </>
  );
}
