import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { site } from "../../data/site";
import { Band } from "../../components/sections/Band";
import { FaqSection } from "../../components/sections/shared";
import { JobReportPhone } from "../../components/sections/JobReportPhone";
import { WhatsAppLink } from "../../components/ui/actions";

// Revved for business. Mostly reading: businesses whose customers ask about things they don't do
// (detailers, tyre and wrap shops, garages without tuning) refer them to Revved and get a share of
// every paid job. Fleets and forecourts work with Revved directly. No animation; one phone mock-up
// to show how a job ends. Fees and terms live in the outreach, not here. Voice: confident, plain.
export const metadata: Metadata = {
  title: "Refer Customers to Revved, East London & Essex",
  description: "Detailers, tyre shops, wrap shops and garages: send your customers to Revved for remaps, batteries, servicing and diagnostics, and get a share of every job.",
  alternates: { canonical: "/business" },
};

const PARTNER_MESSAGE = "Hi Revved, I'd like to talk about partnering.\nBusiness: \nWhat we do: ";
const DIRECT_MESSAGE = "Hi Revved, I run a fleet / a car dealership and I'd like to talk.\nBusiness: \nHow many vehicles: ";

const steps = [
  "You mention us.",
  "They message us with your name or code.",
  "We do the job.",
  "You get your share once it's paid.",
];

const suits = [
  { title: "Detailing studios", text: "Your customers already care about their cars. Many want more from them." },
  { title: "Tyre and wheel shops", text: "You hear about warning lights, flat batteries and tuning every day." },
  { title: "Wrap and styling shops", text: "New look, more power. The two go together." },
  { title: "Garages that don't tune", text: "Remaps, coding and software work you don't have the kit for." },
];

const faqs = [
  { question: "What can I refer?", answer: "Remaps, gearbox remaps, batteries, jump starts, servicing, brakes and diagnostics, anywhere within about 20 miles of Ilford." },
  { question: "How much do I get?", answer: "A share of every job you send us that's paid. It depends on the work, and we agree it with you before the first one." },
  { question: "When do I get paid?", answer: "Once the customer has paid for the job." },
  { question: "Do I have to do anything?", answer: "No. Mention us, or hand over your code. We do the rest." },
];

const eyebrow = "text-[12px] font-bold uppercase tracking-[0.18em]";

export default function BusinessPage() {
  return (
    <>
      {/* Hero: type only */}
      <section className="bg-dark text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-5 sm:px-8 lg:pb-24 lg:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-white/70">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-white">Revved for business</li>
            </ol>
          </nav>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,7vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            Your customers ask about their cars. <span className="text-plum-tint">Send them our way.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-white/80">
            You bring the customer. We do the work. You get a share of every job.
          </p>
          <WhatsAppLink variant="primary" message={PARTNER_MESSAGE} className="mt-9 min-h-[56px] px-7 text-[16px]">
            Talk to us about partnering
          </WhatsAppLink>
        </div>
      </section>

      {/* The long read */}
      <Band id="why">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16">
          <p className={`${eyebrow} text-plum lg:pt-3`}>Why partner with Revved</p>
          <div className="max-w-[40rem] text-[19px] leading-[1.75] text-ink sm:text-[20px]">
            <p>
              You run a detailing studio, a tyre shop, a wrap shop. Every week, customers ask you things you don&apos;t do.{" "}
              <em className="font-accent text-[1.08em] text-plum">Can you remap it? The battery&apos;s going. There&apos;s a warning light.</em>{" "}
              Most of the time the answer is &ldquo;not us&rdquo;, and the conversation ends there.
            </p>
            <p className="mt-6">
              Send them to us instead. We speak to them, quote them, go to their door, do the job and look after them afterwards. Your name
              brought them to us, so we look after them properly.
            </p>
            <p className="mt-6">
              For every job that&apos;s paid, you get a share. No kit to buy, no time given up, nothing to manage. You recommend someone you
              trust, and you&apos;re paid for it.
            </p>
          </div>
        </div>
      </Band>

      {/* How a referral works */}
      <Band id="referral" className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16">
          <p className={`${eyebrow} text-plum lg:pt-3`}>How a referral works</p>
          <ol className="max-w-[40rem] border-t border-line">
            {steps.map((s, i) => (
              <li key={s} className="flex items-baseline gap-6 border-b border-line py-5">
                <span aria-hidden="true" className="w-8 shrink-0 font-accent text-[30px] italic leading-none text-plum">{i + 1}</span>
                <span className="text-[20px] font-medium tracking-[-0.01em] sm:text-[22px]">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      {/* Who it suits */}
      <Band id="who" className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16">
          <p className={`${eyebrow} text-plum lg:pt-3`}>Who it suits</p>
          <ul className="grid max-w-[48rem] gap-x-10 gap-y-7 sm:grid-cols-2">
            {suits.map((s) => (
              <li key={s.title}>
                <h3 className="text-[19px] font-semibold tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* How every job ends */}
      <Band id="report" tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          <div>
            <p className={`${eyebrow} text-white/70`}>How we work</p>
            <h2 className="mt-3 text-[clamp(2rem,6vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em]">Every job ends with a report.</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">
              Photos, what we checked, what we did and the figures before and after, sent on WhatsApp the moment we finish. Your customers
              see exactly what they paid for.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5 text-[16px] text-white/85">
              {["The price agreed before we start", "The original software saved on every software job", "Nothing done without their say-so"].map((t) => (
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

      {/* Fleets and forecourts: a direct relationship */}
      <Band id="fleets" tone="plum">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className={`${eyebrow} text-white/70`}>Fleets and forecourts</p>
            <h2 className="mt-3 text-[clamp(1.9rem,5.5vw,2.875rem)] font-medium leading-[1.08] tracking-[-0.02em]">Run a fleet or a forecourt?</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/80">
              Work with us directly. Servicing, checks, diagnostics and software at your premises, early or late, so your vehicles spend
              less time off the road.
            </p>
          </div>
          <WhatsAppLink variant="primary" message={DIRECT_MESSAGE} className="min-h-[56px] shrink-0 px-7 text-[16px]">
            Talk to us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </WhatsAppLink>
        </div>
      </Band>

      <FaqSection id="questions" title="Partner questions." items={faqs} />

      <Band id="partners" className="border-t border-line">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <p className={`${eyebrow} text-plum`}>Car clubs and creators</p>
            <h2 className="mt-3 text-[clamp(1.9rem,6.4vw,2.875rem)] font-medium leading-[1.08] tracking-[-0.02em]">Got an audience?</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-soft">
              Run a car club, a meet or a local channel in {site.serviceAreaSummary}? Ask us about a partner code for your members.
            </p>
          </div>
          <WhatsAppLink variant="primary" message={PARTNER_MESSAGE} className="min-h-[56px] shrink-0 px-7 text-[16px]">
            Talk to us about partnering
          </WhatsAppLink>
        </div>
      </Band>
    </>
  );
}
