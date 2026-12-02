import { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { site } from "../../data/site";
import { PageHero } from "../../components/sections/PageHero";
import { Band, BandHeader, cardClass } from "../../components/sections/Band";
import { FaqSection } from "../../components/sections/shared";
import { TwoPaths } from "../../components/sections/TwoPaths";
import { JobReportPhone } from "../../components/sections/JobReportPhone";
import { WhatsAppLink } from "../../components/ui/actions";
import { cn } from "../../lib/utils";

// Revved for business. One story: the work you can't do, can't fit in or can't wait for, done at
// your premises. Partners send the vehicle or customer; Revved quotes, does the job, bills and
// handles aftercare; the partner gets a share. Trust without reviews: you see everything (the job
// report), and it starts with one vehicle. Voice: confident, never needy. Fees, rates and terms live in the
// outreach, not here. Sections have ids so outreach messages can link straight to them.
export const metadata: Metadata = {
  title: "Mobile Mechanic for Garages & Fleets, East London",
  description: "Servicing, diagnostics, software and remaps at your premises for garages, fleets and dealers across East London & Essex. Start with one vehicle.",
  alternates: { canonical: "/business" },
};

const TRADE_MESSAGE = "Hi Revved, trade enquiry.\nBusiness: \nReg: \nWhat it needs: ";
const PARTNER_MESSAGE = "Hi Revved, I'd like to talk about a partnership. I run a car club / I'm a creator / I have a business: ";

const youDo = [
  "Your customers stay your customers",
  "Your share on every paid job",
  "No tools to buy, no bay tied up",
];
const weDo = [
  "The quote, the job and the bill",
  "A report on WhatsApp when it's done",
  "The aftercare, if anything comes up",
];

const who = [
  {
    id: "garages",
    title: "Garages and MOT centres",
    lead: "The jobs you turn away, or can't fit in.",
    points: ["Remaps, gearbox and software work", "Coding, DPF and fault-finding", "Overflow when the bays are full"],
  },
  {
    id: "fleets",
    title: "Fleets, vans and trucks",
    lead: "Every day off the road costs you.",
    points: ["Servicing, brakes and batteries on site", "Checks and diagnostics, early or late", "Software and economy tuning for high-mileage vehicles"],
  },
  {
    id: "dealers",
    title: "Car dealers",
    lead: "Stock sorted on the forecourt, not in a queue.",
    points: ["Diagnostics and checks before sale", "Batteries on cars that sit", "Remaps for buyers who ask"],
  },
];

const faqs = [
  { question: "Who looks after the customer?", answer: "We quote, do the job, bill them and handle the aftercare. They stay your customer, and we never sell to them behind your back." },
  { question: "What can you work on?", answer: "Cars and vans, and many trucks. Send the reg and what it needs, and we'll tell you straight away if it's something we can do." },
  { question: "Where do you work?", answer: `At your premises, anywhere within about 20 miles of Ilford, across ${site.serviceAreaSummary}. Further out, ask us.` },
  { question: "How does the money work?", answer: "You get a share of every job you send us that's paid. It depends on the work, and we agree it with you before the first job." },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        tone="dark"
        crumb="Revved for business"
        chip="Trade"
        title="The work you can't fit in. Done at yours."
        intro={<p>Servicing, checks, diagnostics, software and remaps for garages, fleets and dealers across {site.serviceAreaSummary}. At your premises, early or late.</p>}
        visual={<TwoPaths />}
        aside={
          <div className="rounded-xl border border-white/20 bg-white/[0.08] p-5 lg:p-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">Start with one vehicle</p>
            <p className="mt-2 text-[20px] font-semibold leading-snug">Send the reg and what it needs. We&apos;ll come back with a price.</p>
            <WhatsAppLink variant="primary" message={TRADE_MESSAGE} className="mt-5 w-full min-h-[56px] text-[16px]">
              Send a reg
            </WhatsAppLink>
          </div>
        }
      />

      <Band id="how">
        <BandHeader eyebrow="How it works" title="How it works between us." />
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          <div className={cn(cardClass.cream, "p-6 lg:p-8")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plum">You</p>
            <p className="mt-2 text-[24px] font-semibold leading-snug tracking-[-0.01em]">Send us the vehicle, or the customer.</p>
            <ul className="mt-5 flex flex-col gap-3 text-[17px]">
              {youDo.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-plum p-6 text-white lg:p-8">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plum-tint">Revved</p>
            <p className="mt-2 text-[24px] font-semibold leading-snug tracking-[-0.01em]">We take it from there.</p>
            <ul className="mt-5 flex flex-col gap-3 text-[17px]">
              {weDo.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-plate" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band id="who" className="border-t border-line">
        <BandHeader eyebrow="Who it's for" title="Built around how your business runs." />
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {who.map((w) => (
            <li key={w.id} id={w.id} className={cn(cardClass.cream, "scroll-mt-24 p-6")}>
              <h3 className="text-[20px] font-semibold tracking-[-0.01em]">{w.title}</h3>
              <p className="mt-1 text-[16px] text-ink-soft">{w.lead}</p>
              <ul className="mt-4 flex flex-col gap-2 text-[15px]">
                {w.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Check className="mt-[3px] h-4 w-4 shrink-0 text-plum" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="report" tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">You see everything</p>
            <h2 className="mt-3 text-[clamp(2rem,6vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em]">Every job ends with a report.</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">
              Photos, what we checked, what we did and the figures before and after, sent on WhatsApp the moment we finish. One for every vehicle, to you and your customer.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5 text-[16px] text-white/85">
              {["The price agreed before we start", "The original software saved on every software job", "Nothing done that you didn't approve"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-plate" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <JobReportPhone />
        </div>
      </Band>

      <Band id="start" tone="plum">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">Get started</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,8vw,5rem)] uppercase leading-[0.95]">Start with one vehicle.</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">Send the reg and what it needs. We&apos;ll take it from there.</p>
          </div>
          <WhatsAppLink variant="primary" message={TRADE_MESSAGE} className="min-h-[56px] shrink-0 px-7 text-[16px]">
            Send a reg <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </WhatsAppLink>
        </div>
      </Band>

      <FaqSection id="questions" title="Trade questions." items={faqs} />

      <Band id="partners" className="border-t border-line">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plum">Detailers, tyre shops, car clubs and creators</p>
            <h2 className="mt-3 text-[clamp(1.9rem,6.4vw,2.875rem)] font-medium leading-[1.08] tracking-[-0.02em]">Let&apos;s work together.</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-soft">Your customers or followers ask who to trust with their car? Ask us about a partner code.</p>
          </div>
          <WhatsAppLink message={PARTNER_MESSAGE} className="min-h-[56px] shrink-0 px-7 text-[16px] text-plum hover:bg-plum/10">
            Message us on WhatsApp
          </WhatsAppLink>
        </div>
      </Band>
    </>
  );
}
