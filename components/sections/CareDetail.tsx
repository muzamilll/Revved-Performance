import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EnquiryButton } from "../enquiry/EnquiryButton";
import { Band, BandHeader } from "./Band";
import { InkClip } from "./ink-hero/InkScene";
import { regions } from "../../data/locations";
import { CareCategory, CareJob } from "../../types";
import { cn } from "../../lib/utils";

// The parts of a car care page that help people decide: the jobs as cards you can take in at a
// glance, the signs it's time, one short read, and the service story playing this page's job.

function Price({ children }: { children: React.ReactNode }) {
  return <span className="rounded-sm bg-plate px-2.5 py-1 text-[18px] font-bold leading-tight tracking-[-0.01em] text-ink whitespace-nowrap">{children}</span>;
}

function Quote({ job }: { job: CareJob }) {
  return (
    <EnquiryButton
      plain
      choice={job.id}
      aria-label={`Get a quote: ${job.name}`}
      className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-plum underline-offset-4 hover:underline"
    >
      Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </EnquiryButton>
  );
}

// The one job with a page of its own.
function detailHref(category: CareCategory, job: CareJob) {
  return category.slug === "diagnostics" && job.id === "pre-purchase-inspection" ? `/diagnostics/${job.id}` : null;
}

// The lead job as a wide card with what comes with it on show, then the rest as a grid.
export function JobCards({ category }: { category: CareCategory }) {
  const [lead, ...rest] = [
    category.jobs.find((j) => j.id === category.primaryJobId)!,
    ...category.jobs.filter((j) => j.id !== category.primaryJobId),
  ];
  return (
    <Band>
      <BandHeader eyebrow={category.name} title={category.jobsHeading} aside="Every price is agreed with you before we start." />

      <article id={lead.id} className={cn("scroll-mt-24 grid overflow-hidden rounded-2xl border border-line bg-white", lead.includes && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]")}>
        <div className="flex flex-col p-6 sm:p-8">
          <h3 className="text-[24px] font-bold tracking-[-0.015em] sm:text-[28px]">{lead.name}</h3>
          <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-ink-soft">{lead.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto lg:pt-8">
            <Price>{lead.price}</Price>
            <EnquiryButton choice={lead.id} className="min-h-[52px] px-7 text-[16px]" />
          </div>
        </div>
        {lead.includes && (
          <div className="border-t border-line bg-cream p-6 sm:p-8 lg:border-l lg:border-t-0">
            <p className="inline-block rounded-sm bg-plum px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">{lead.includesLabel ?? "What's included"}</p>
            <ul className="mt-4 grid gap-y-2.5">
              {lead.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] font-medium">
                  <span className="mt-[1px] grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white"><Check className="h-4 w-4 text-plum" aria-hidden="true" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      {rest.length > 0 && (
      <ul className={cn("mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:gap-5", rest.length > 2 && "lg:grid-cols-3")}>
        {rest.map((job) => (
          <li key={job.id} id={job.id} className={cn("scroll-mt-24 flex flex-col rounded-2xl border bg-white p-6", job.tag ? "border-ink" : "border-line")}>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[19px] font-bold leading-snug tracking-[-0.01em]">{job.name}</h3>
              {job.tag && <span className="shrink-0 rounded-sm bg-ink px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">{job.tag}</span>}
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{job.description}</p>
            {detailHref(category, job) && (
              <Link href={detailHref(category, job)!} className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink underline underline-offset-4 hover:text-plum">
                What the inspection covers <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <div className="mt-auto flex items-center justify-between gap-4 pt-5">
              <Price>{job.price}</Price>
              <Quote job={job} />
            </div>
          </li>
        ))}
      </ul>
      )}
    </Band>
  );
}

export function SignsBand({ category }: { category: CareCategory }) {
  if (!category.signs) return null;
  return (
    <Band className="border-t border-line">
      <BandHeader eyebrow="Signs it's time" title={category.signsHeading ?? "Signs it's time"} />
      <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
        {category.signs.map((s, i) => (
          <li key={s.title} className="border-t-2 border-ink py-5">
            <span className="font-display text-[28px] leading-none text-plum">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-[18px] font-bold tracking-[-0.01em]">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

export function ExplainerBand({ category }: { category: CareCategory }) {
  if (!category.explainer) return null;
  const e = category.explainer;
  return (
    <Band className="border-t border-line">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-14">
        <BandHeader eyebrow={e.eyebrow} title={e.title} className="mb-0 lg:mb-0" />
        <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed">
          {e.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
      </div>
    </Band>
  );
}

// The service story, playing this page's job. Replaces a repeated "How it works" on each page.
export function SceneBand({ category }: { category: CareCategory }) {
  if (!category.scene) return null;
  const towns = ["Ilford", ...regions.flatMap((r) => r.towns.slice(0, 2))].slice(0, 9);
  return (
    <Band tone="plum">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center lg:gap-14">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">How it works</p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,4rem)] uppercase leading-[0.92]">{category.scene.title}</h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/85">
            Tell us what&apos;s going on. We agree the price and time with you, come to the car and sort it there.
          </p>
          <p className="mt-6 max-w-md text-[14px] leading-relaxed text-white/65">
            {category.name} across East London &amp; Essex, including {towns.join(", ")}.
          </p>
        </div>
        <InkClip clip={category.scene.clip} />
      </div>
    </Band>
  );
}
