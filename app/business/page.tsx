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
// your premises, and why that's a win for both sides. Trust without reviews: you see everything
// (the job report), and you only have to try us on one vehicle. Fees, rates and terms live in the
// outreach, not here. Sections have ids so outreach messages can link straight to them.
export const metadata: Metadata = {
  title: "Mobile Mechanic for Garages & Fleets, East London",
  description: "Servicing, diagnostics, software and remaps at your premises for garages, fleets and dealers across East London & Essex. Try us on one vehicle.",
  alternates: { canonical: "/business" },
};

const TRADE_MESSAGE = "Hi Revved, trade enquiry.\nBusiness: \nReg: \nWhat it needs: ";
const PARTNER_MESSAGE = "Hi Revved, I'd like to talk about a partnership. I run a car club / I'm a creator / I have a business: ";

const youGet = [
  "Work you'd turn away, done at yours and billed by you",
  "Vehicles back earning the same day, not next week",
  "Your customer stays yours, always",
  "No kit to buy, no bay tied up",
];
const weGet = [
  "Work on our quieter days",
  "Vehicles we'd never reach on our own",
  "A partner to send work back to: MOTs, tyres, bodywork",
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
  { question: "Will you take our customers?", answer: "No. When you book us, the customer is yours and you bill them. We never sell other work to them behind your back." },
  { question: "What can you work on?", answer: "Cars and vans, and many trucks. Send the reg and what it needs, and we'll tell you straight away if it's something we can do." },
  { question: "Where do you work?", answer: `At your premises, anywhere within about 20 miles of Ilford, across ${site.serviceAreaSummary}. Further out, ask us.` },
  { question: "What do trade rates look like?", answer: "They depend on the work and how often you need us. Try us on one vehicle first, then we'll talk rates." },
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
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">Try us on one vehicle</p>
            <p className="mt-2 text-[20px] font-semibold leading-snug">No contract. Send one reg and judge us on that job.</p>
            <WhatsAppLink variant="primary" message={TRADE_MESSAGE} className="mt-5 w-full min-h-[56px] text-[16px]">
              Send a reg
            </WhatsAppLink>
          </div>
        }
      />

      <Band id="win-win">
        <BandHeader eyebrow="Why it works" title="A win for you. A win for us." />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-5">
          <div className={cn(cardClass.cream, "p-6 lg:p-8")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plum">You get</p>
            <ul className="mt-4 flex flex-col gap-3 text-[17px]">
              {youGet.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-plum p-6 text-white lg:p-8">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-plum-tint">We get</p>
            <ul className="mt-4 flex flex-col gap-3 text-[17px]">
              {weGet.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-plate" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/15 pt-4 text-[15px] leading-relaxed text-white/75">No catch. We&apos;re building a business on work done well, and on partners who send more of it.</p>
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
              Photos, what we checked, what we did and the figures before and after, sent to you on WhatsApp the moment we finish. One for every vehicle. Forward it to your customer, or keep it for your records.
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
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">Start small</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,8vw,5rem)] uppercase leading-[0.95]">Try us on one vehicle.</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">No contract, no commitment. Send one reg and what it needs. If we don&apos;t earn the next one, you&apos;ve lost nothing.</p>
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
