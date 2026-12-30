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
import { DpfClip } from "../../components/sections/ink-hero/DpfScene";

// Its own page because "dpf cleaning near me" is the strongest local search we have (Semrush and
// Keyword Planner, Dec 2026). Cleaning only: DPF removal stays under Performance and isn't linked here.
// Copy agreed in "Revved DPF page: SEO plan and copy" (31 Dec 2026).
const job = getCareCategory("servicing")!.jobs.find((j) => j.id === "dpf-service")!;
const description =
  "DPF light on? We clean and regenerate your DPF at your home or work across East London and Essex. Health check first, report after. From £149.";

export const metadata: Metadata = {
  title: "Mobile DPF Cleaning East London & Essex from £149",
  description,
  alternates: { canonical: "/dpf-cleaning" },
};

const signs = [
  { title: "DPF or engine warning light", text: "On the dashboard, and still there after a long, steady drive." },
  { title: "Limp mode", text: "The car limits its power to protect the engine." },
  { title: "Loss of power", text: "Especially when pulling away or going uphill." },
  { title: "Higher fuel use", text: "With no change in how or where you drive." },
  { title: "Fan running after you switch off", text: "Or the idle sits high: often a regen trying and failing to finish." },
];

const includes = [
  "Health check: fault scan, soot level, pressure sensor and live data",
  "Chemical clean to break up the soot",
  "Forced regeneration to burn it off",
  "Sensor checks and adaptation reset",
  "Road test",
  "Before and after readings, sent to you on WhatsApp",
  "28-day aftercare",
];

const extras = [
  { name: "Forced regeneration only, for lightly blocked filters", price: "£99" },
  { name: "DPF health check on its own", price: "£65, taken off the clean or regen if you go ahead" },
  { name: "DPF pressure sensor replacement", price: "Quoted from your reg" },
];

const steps = [
  { title: "WhatsApp us your reg.", text: "We confirm the price and a time that suits you." },
  { title: "Health check.", text: "We scan the car, read the soot level and check the sensors. If the filter can't be cleaned on the car, we tell you then, and you only pay for the check." },
  { title: "Clean and regen.", text: "Usually about 1 to 2 hours, at your home or work." },
  { title: "Road test and report.", text: "We check the readings again and send you the before and after." },
];

const faqs = [
  { question: "How much does DPF cleaning cost?", answer: "Our mobile DPF clean and regen is £149 for most cars. A new DPF usually costs £1,000 to £3,500, which is why it's worth cleaning first." },
  { question: "How long does it take?", answer: "Usually about 1 to 2 hours at your home or work." },
  { question: "Can a DPF be cleaned without taking it off?", answer: "Yes, in most cases. We clean it on the car with a chemical and a forced regeneration. Filters blocked with ash, or damaged, need to come off, and we'll tell you before we start." },
  { question: "Will my car pass its MOT afterwards?", answer: "A blocked DPF can cause an MOT emissions fail, and a clean usually sorts that. The MOT checks more than the DPF, so nobody can promise a pass, but we'll tell you if we spot anything else." },
  { question: "Will it block again?", answer: "It can, if the car keeps doing only short trips or a sensor fault is left unfixed. That's why we check for faults first and give you driving tips after." },
  { question: "What if my filter can't be cleaned?", answer: "You pay £65 for the health check, and we explain what it needs. Nothing is done without your OK." },
];

export default function DpfCleaningPage() {
  const price = Number(job.price.replace(/[^0-9.]/g, ""));
  return (
    <>
      <TrackView event="service_view" properties={{ service: "dpf-cleaning" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "name": "Mobile DPF cleaning", "serviceType": "DPF cleaning", "description": description, "url": absoluteUrl("/dpf-cleaning"), "provider": providerLd(site.name, getWhatsAppNumber()), "areaServed": areaServedLd(), "offers": { "@type": "Offer", "price": price, "priceCurrency": "GBP" } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": absoluteUrl("/") },
        { "@type": "ListItem", "position": 2, "name": "Servicing", "item": absoluteUrl("/servicing") },
        { "@type": "ListItem", "position": 3, "name": "DPF cleaning", "item": absoluteUrl("/dpf-cleaning") },
      ] }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map((f) => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } })) }} />

      <PageHero
        crumb="DPF cleaning"
        parents={[{ label: "Servicing", href: "/servicing" }]}
        chip="Mobile DPF cleaning · East London & Essex"
        title="DPF light on? Get it cleaned, not replaced."
        intro={<p>We clean and regenerate your diesel particulate filter at your home or work, across East London and Essex. Health check first, so you know it can be fixed before you pay for the clean.</p>}
        aside={<HeroPriceBox label="DPF clean & regen" price={job.price} note="For most cars."><EnquiryButton choice={job.id} className="min-h-[52px]" /></HeroPriceBox>}
        promises={["Health check before we start", "Before and after readings", "28-day aftercare"]}
      />

      <Band>
        <BandHeader eyebrow="Signs" title="Signs your DPF is blocked." aside="A blocked DPF usually shows up as a warning light, then gets worse. The sooner it's cleaned, the more likely it can be saved." />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {signs.map((s) => (
            <li key={s.title} className="border-t border-line pt-5">
              <h3 className="text-[20px] font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band className="border-t border-line">
        <BandHeader eyebrow="Why it happens" title="Why DPFs block." />
        <div className="max-w-[42rem]">
          <p className=" text-[17px] leading-[1.7] text-ink/85">
            A DPF traps soot from the exhaust and burns it off on longer drives. Short trips and stop-start city driving never get the exhaust hot enough, so the soot builds up until the filter blocks.
          </p>
          <p className="mt-4 text-[17px] leading-[1.7] text-ink/85">
            That&apos;s why it&apos;s so common around London: school runs, deliveries and traffic are exactly the driving a DPF doesn&apos;t like. A faulty sensor or EGR valve can also stop the filter clearing itself, so we check for those too. Our guide to the{" "}
            <Link href="/guides/dpf-warning-light" className="font-semibold text-plum underline underline-offset-4">DPF warning light</Link> covers what to try yourself first.
          </p>
        </div>
      </Band>

      <Band className="border-t border-line" id="price">
        <BandHeader eyebrow="Price" title={`Mobile DPF cleaning, from ${job.price}.`} aside="A chemical clean and forced regeneration, done where your car is parked." />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div className={cn(cardClass.cream, "p-6 lg:p-8")}>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-plum">DPF clean & regen</p>
            <p className="mt-1 text-[36px] font-bold leading-tight tracking-[-0.02em]">{job.price}</p>
            <ul className="mt-5 space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px]">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6"><EnquiryButton choice={job.id} className="min-h-[52px]" /></div>
          </div>
          <div>
            <h3 className="text-[20px] font-semibold tracking-[-0.01em]">Also available</h3>
            <ul className="mt-4 border-b border-line">
              {extras.map((e) => (
                <li key={e.name} className="flex flex-col gap-1 border-t border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="text-[16px]">{e.name}</span>
                  <span className="text-[16px] font-semibold sm:text-right">{e.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band className="border-t border-line">
        <BandHeader eyebrow="Regen or clean" title="Regen or clean: what's the difference?" />
        <div className="max-w-[42rem]">
          <p className=" text-[17px] leading-[1.7] text-ink/85">
            A forced regeneration burns the soot off using the car&apos;s own computer. A clean adds a chemical first, which breaks up heavier soot so the regen can clear it.
          </p>
          <p className="mt-4 text-[17px] leading-[1.7] text-ink/85">
            Most filters that have set off a warning light need both, which is why our standard job is a clean and regen together. The health check tells us which your car needs. If the soot is light, a regen on its own can be enough, for £99.
          </p>
          <p className="mt-4 text-[17px] leading-[1.7] text-ink/85">
            <strong className="font-semibold">What neither can fix: ash.</strong> Ash is what&apos;s left after soot burns, and it builds up over many years. A filter full of ash needs an off-car clean or a new filter. If that&apos;s what we find, we tell you before we start.
          </p>
        </div>
      </Band>

      <Band tone="plum">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-center lg:gap-14">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">How it works</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,4rem)] uppercase leading-[0.92]">How our DPF clean works.</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-plate text-[15px] font-bold text-ink">{i + 1}</span>
                  <p className="text-[17px] leading-relaxed text-white/90"><strong className="font-semibold text-white">{s.title}</strong> {s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <DpfClip />
        </div>
      </Band>

      <Band>
        <BandHeader eyebrow="Aftercare" title="28-day aftercare." />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="max-w-[34rem] text-[17px] leading-[1.7] text-ink/85">If the DPF light comes back within 28 days and there&apos;s no other fault, we come back and regenerate it free.</p>
          </div>
          <div className={cn(cardClass.cream, "p-6")}>
            <h3 className="text-[18px] font-semibold">To help your DPF stay clear</h3>
            <ul className="mt-4 space-y-3 text-[16px] leading-relaxed">
              <li>Every week or two, drive for 20 to 30 minutes at a steady speed on a dual carriageway or motorway.</li>
              <li>If the DPF light comes on, don&apos;t ignore it: a long drive often clears it early.</li>
              <li>Keep up with oil changes, and use the oil your car is meant to have.</li>
            </ul>
          </div>
        </div>
      </Band>

      <FaqSection title="DPF cleaning questions." items={faqs} />
      <FinalCall choice={job.id} />
    </>
  );
}
