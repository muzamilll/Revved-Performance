import { Metadata } from "next";
import { BadgeCheck, Clock, Handshake, MapPin, ScanLine, ArrowRight } from "lucide-react";
import { site } from "../../data/site";
import { workItems, type WorkPhoto, type WorkReview } from "../../data/work";
import { remapResults } from "../../data/results";
import { PageHero } from "../../components/sections/PageHero";
import { Band, BandHeader, cardClass } from "../../components/sections/Band";
import { FaqSection } from "../../components/sections/shared";
import { WhatsAppLink } from "../../components/ui/actions";
import { Img } from "../../components/ui/Img";
import { cn } from "../../lib/utils";

// Revved for business. The page's one job: make a garage, dealer or partner comfortable saying
// yes to a first conversation. Remaps lead (where Revved is different and the margin is);
// car care for fleets and dealers is offered too. Fees, rates and terms live in the outreach,
// not here. Each section has an id so outreach messages can link straight to it.
export const metadata: Metadata = {
  title: "Trade Remapping for Garages, East London & Essex",
  description: "Stage 1, Stage 2 and gearbox remaps at your workshop, for garages, dealers and fitters across East London & Essex. Your customer stays yours. Trade rates on request.",
  alternates: { canonical: "/business" },
};

const TRADE_MESSAGE = "Hi Revved, trade enquiry.\nBusiness: \nReg: \nWhat it needs: ";
const PARTNER_MESSAGE = "Hi Revved, I'd like to talk about a partnership. I run a car club / I'm a creator: ";

const reasons = [
  { icon: BadgeCheck, title: "Authorised Top Gear Tuning agent", text: "Custom files for each car, checked against the reg before we quote." },
  { icon: ScanLine, title: "Health check before and after", text: "The original file is saved first, so any car can go back to standard." },
  { icon: Handshake, title: "Your customer stays yours", text: "We never sell to your customer behind your back. Your name on the job, if you want it." },
  { icon: Clock, title: "At your premises, 7am to midnight", text: "Early or late, so we don't get in the way of your day. Price agreed before we start." },
];

const steps = [
  { title: "Send the reg", text: "And what the car needs. A message on WhatsApp is enough." },
  { title: "We quote", text: "Checked for that exact car. You agree the price and a time." },
  { title: "We do it at yours", text: "At your workshop or forecourt. Before and after figures sent to you." },
];

const partners = [
  { id: "garages", title: "Specialist garages and MOT centres", text: "Customers ask about tuning. Book us in instead of sending them elsewhere." },
  { id: "fitters", title: "Exhaust and performance fitters", text: "Hardware fitted? We map it to match, Stage 2 included." },
  { id: "dealers", title: "Car dealers", text: "Remaps for buyers, plus diagnostics, batteries and pre-sale checks on stock." },
  { id: "fleets", title: "Fleets", text: "Servicing, brakes and batteries where the cars are parked." },
  { id: "referrers", title: "Detailers, wrap and tyre shops", text: "Your customers ask who to trust with their car. Send them our way." },
];

const faqs = [
  { question: "Will you take our customers?", answer: "No. On trade work the customer is yours: you book us and bill them. We don't sell other work to them behind your back." },
  { question: "Which cars can you remap?", answer: "Most cars and vans. Send the reg and we check it with Top Gear Tuning before quoting. Some ECUs need bench work, and we'll tell you before we start." },
  { question: "Where do you work?", answer: `At your premises, anywhere within about 20 miles of Ilford, across ${site.serviceAreaSummary}. Further out, ask us.` },
  { question: "What do trade rates look like?", answer: "They depend on the job and how often you send work. Tell us about your business and we'll send them over." },
  { question: "Do you only do remaps?", answer: "No. For dealers and fleets we also do diagnostics, batteries, servicing and brakes." },
];

export default function BusinessPage() {
  const photos = workItems.filter((w): w is WorkPhoto => w.kind === "photo" && /remap/i.test(w.job));
  const review = workItems.find((w): w is WorkReview => w.kind === "review" && /remap/i.test(w.job));

  return (
    <>
      <PageHero
        tone="dark"
        crumb="Revved for business"
        image={{ name: "stage-1-remap-bench", alt: "A car ECU on the workbench, wired to a programming tool and a laptop" }}
        chip="Trade"
        title="Trade remapping, at your workshop."
        intro={<p>Stage 1, Stage 2 and gearbox remaps for garages, dealers and fitters across {site.serviceAreaSummary}. Your customer stays yours.</p>}
        aside={
          <div className="rounded-xl border border-white/20 bg-white/[0.08] p-5 lg:p-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">Got a car this week?</p>
            <p className="mt-2 text-[20px] font-semibold leading-snug">Send us the reg and what it needs. We&apos;ll quote it.</p>
            <WhatsAppLink variant="primary" message={TRADE_MESSAGE} className="mt-5 w-full min-h-[56px] text-[16px]">
              Send a reg
            </WhatsAppLink>
          </div>
        }
      />

      <Band id="why">
        <BandHeader eyebrow="Why work with us" title="A tuner you can put your name to." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className={cn(cardClass.cream, "p-6")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-plum/10 text-plum">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold leading-snug tracking-[-0.01em]">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="proof" tone="dark">
        <BandHeader tone="dark" eyebrow="Real jobs" title="Recent remaps." />
        <ul className="grid gap-4 sm:grid-cols-3 lg:gap-5">
          {photos.slice(0, 3).map((p) => {
            const r = remapResults.find((x) => p.detail.startsWith(x.car.split(" ")[0]));   // match by make
            return (
              <li key={p.src} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                <div className="relative aspect-[4/3]">
                  <Img src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/60">{r ? `${r.stage} · ${r.detail}` : p.job}</p>
                  <p className="mt-1 text-[18px] font-semibold">{r ? r.car : p.detail}</p>
                  {r && (
                    <p className="mt-2 text-[15px] text-white/80">
                      <span className="font-semibold text-plate">{r.bhp[0]} → {r.bhp[1]} bhp</span>
                      <span className="mx-2 text-white/30">·</span>
                      {r.nm[0]} → {r.nm[1]} Nm
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {review && (
          <figure className="mt-8 max-w-2xl">
            <blockquote className="text-[19px] leading-relaxed text-white/90">&ldquo;{review.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-[14px] text-white/60">{review.firstName} · {review.job}</figcaption>
          </figure>
        )}
      </Band>

      <Band id="how">
        <BandHeader eyebrow="How trade jobs work" title="One message to start." />
        <ol className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {steps.map((s, i) => (
            <li key={s.title} className={cn(cardClass.cream, "p-6")}>
              <span aria-hidden="true" className="font-accent text-[32px] italic leading-none text-plum">{i + 1}</span>
              <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band id="who" className="border-t border-line">
        <BandHeader eyebrow="Who we work with" title="Built around how your business runs." />
        <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">
          {partners.map((p) => (
            <li key={p.id} id={p.id} className="scroll-mt-24 border-b border-line py-5">
              <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ul>
        <WhatsAppLink variant="secondary" message={TRADE_MESSAGE} className="mt-8 px-6 text-plum hover:bg-plum/10">
          Talk to us about trade work <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </WhatsAppLink>
      </Band>

      <FaqSection id="questions" title="Trade questions." items={faqs} />

      <Band id="partners" tone="plum">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Car clubs and creators
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,6.4vw,2.875rem)] font-medium leading-[1.08] tracking-[-0.02em]">Let&apos;s work together.</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-white/80">Run a car club, a meet or a local channel? Ask us about a partner code for your members.</p>
          </div>
          <WhatsAppLink message={PARTNER_MESSAGE} className="min-h-[56px] shrink-0 px-7 text-[16px] text-white">
            Message us on WhatsApp
          </WhatsAppLink>
        </div>
      </Band>
    </>
  );
}
