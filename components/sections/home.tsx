import { WorkStrip } from "./WorkStrip";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { CallLink } from "../ui/actions";
import { EnquiryButton } from "../enquiry/EnquiryButton";
import { Band, BandHeader } from "./Band";
import { careCategories } from "../../data/care";
import { photos, CarePhotoKey, Photo as PhotoData } from "../../data/photos";
import { Photo } from "../ui/Photo";
import { site } from "../../data/site";
import { workItems, sampleWorkItems, WorkItem } from "../../data/work";
import { isPreviewBuild } from "../../lib/env";
import { cn } from "../../lib/utils";

// Car care: the four categories as photo tiles (real photography, data/photos.ts).
// Each tile leads with the situation ("If..."), then the service and its "from" price.
const tileCopy: Record<CarePhotoKey, { line: string; tag?: string }> = {
  batteries: { line: "If your car won't start", tag: "24/7" },
  servicing: { line: "If it's due a service" },
  brakes: { line: "If it squeals when you stop" },
  diagnostics: { line: "If a warning light comes on" },
};

const tiles = [
  ...careCategories.map((category) => {
    const key = category.slug as CarePhotoKey;
    return {
      href: `/${category.slug}`,
      name: category.name,
      price: category.cardPrice,
      photo: photos[key] as PhotoData,
      wide: false,
      ...tileCopy[key],
    };
  }),
];

export function CareServices() {
  return (
    <Band id="services">
      <BandHeader
        eyebrow="Car care"
        title={<>What needs<br className="hidden sm:block" /> doing?</>}
        aside="Pick what's going on. Every price is confirmed before we start."
      />

      <ul
        aria-label="Services"
        className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-5 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
      >
        {tiles.map((t) => (
          <li key={t.href} className={cn("w-[78%] shrink-0 snap-start sm:w-auto")}>
            <Link
              href={t.href}
              className={cn(
                "group relative block aspect-[4/5] overflow-hidden rounded-xl bg-dark outline-offset-4",
                "sm:aspect-[4/5]"
              )}
            >
              <Photo
                photo={t.photo}
                sizes={t.wide ? "(min-width: 1280px) 40vw, (min-width: 640px) 100vw, 160vw" : "(min-width: 1280px) 40vw, (min-width: 640px) 92vw, 160vw"}
                className="photo-grade transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(21,11,18,0.9)_0%,rgba(21,11,18,0.35)_30%,rgba(21,11,18,0)_50%)]" />
              {t.tag && (
                <span className="absolute left-4 top-4 rounded-sm bg-plate px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">{t.tag}</span>
              )}
              <span className="absolute inset-x-5 bottom-5 flex flex-col text-white">
                <span className="font-display text-[clamp(2rem,2.6vw,2.5rem)] uppercase leading-none tracking-[0.01em]">{t.name}</span>
                <span className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-[16px] font-bold text-plate">{t.price}</span>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plate text-ink transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* Phones: the tiles scroll sideways; say so, as the next one only peeks in */}
      <p aria-hidden="true" className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-ink-soft sm:hidden">
        Swipe for all {tiles.length} <ArrowRight className="h-4 w-4" />
      </p>

    </Band>
  );
}

// Recent work: real photos and customers' own words. No review platform is named.
// With nothing to show yet it renders marked slots on preview builds and nothing on the live site.
export function RecentWork() {
  const sample = workItems.length === 0;
  if (sample && !isPreviewBuild()) return null;
  const items = sample ? sampleWorkItems : workItems;

  const card = (item: WorkItem, key: string, hidden = false) =>
    item.kind === "photo" ? (
      <li key={key} aria-hidden={hidden || undefined} className="relative mr-4 aspect-[4/5] w-[15rem] shrink-0 overflow-hidden rounded-xl bg-dark sm:w-[18rem] lg:mr-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt={hidden ? "" : item.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(21,11,18,0.85)_0%,rgba(21,11,18,0)_45%)]" />
        <span className="absolute inset-x-4 bottom-4 text-white">
          <span className="block text-[16px] font-semibold">{item.job}</span>
          <span className="block text-[13px] text-white/75">{item.detail}</span>
        </span>
        {sample && <span className="absolute left-3 top-3 rounded-sm bg-white/90 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">Sample</span>}
      </li>
    ) : (
      <li key={key} aria-hidden={hidden || undefined} className="mr-4 flex w-[17rem] shrink-0 flex-col justify-between gap-6 rounded-xl border border-line bg-white p-6 sm:w-[21rem] lg:mr-5">
        <span className="flex flex-col gap-3">
          <span aria-hidden="true" className="text-[15px] tracking-[0.2em] text-plate [text-shadow:0_0_0.5px_#1a1418]">★★★★★</span>
          <blockquote className="font-accent text-[20px] italic leading-[1.4] text-ink">{item.quote}</blockquote>
        </span>
        <span className="text-[14px] font-semibold text-ink-soft">
          {item.firstName} · {item.job}
          {sample && <span className="ml-2 rounded-sm bg-plum/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-plum">Sample</span>}
        </span>
      </li>
    );

  return (
    <Band id="recent-work" containerClassName="max-w-none! px-0! md:px-0! lg:px-0!">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-8 lg:px-12">
        <BandHeader eyebrow="Recent work" title="Done at the door." aside={sample ? "Sample photos and reviews, shown on previews only. The real ones replace them." : undefined} />
      </div>
      {/* Drifts slowly, and can be swiped, dragged or stepped with the arrows. */}
      <WorkStrip label="Recent work">
        {items.map((item, i) => card(item, `a${i}`))}
        {items.map((item, i) => card(item, `b${i}`, true))}
      </WorkStrip>
    </Band>
  );
}

// Jump-starts: the urgent job, given its own moment. Calling is the right action here.
export function JumpStart() {
  return (
    <section aria-labelledby="jump-start-title" className="bg-dark text-white">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px]">
          <Image src="/images/headers/jump-start.webp" alt="Jump leads, ready for a flat battery" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_70%]" />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(21,11,18,0)_60%,rgba(21,11,18,1)_100%)] max-lg:bg-[linear-gradient(to_bottom,rgba(21,11,18,0)_60%,rgba(21,11,18,1)_100%)]" />
        </div>
        <div className="flex flex-col justify-center px-6 pb-14 pt-4 sm:px-10 lg:px-16 lg:py-20">
          <p><span className="inline-block rounded-sm bg-plate px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">Day or night</span></p>
          <h2 id="jump-start-title" className="mt-5 font-display text-[clamp(2.8rem,7vw,5rem)] uppercase leading-[0.9]">
            Won&apos;t start?<br />We&apos;ll get you going.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/80">
            Flat battery at home, at work or on the street. We come out, get the car started, and if the battery&apos;s had it, fit a new one there and then.
          </p>
          <dl className="mt-7 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/12">
            <div className="bg-dark p-4 sm:p-5"><dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">Jump-start</dt><dd className="mt-1 text-[24px] font-bold text-plate">£45</dd></div>
            <div className="bg-dark p-4 sm:p-5"><dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">New battery, fitted</dt><dd className="mt-1 text-[24px] font-bold text-plate">£219</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CallLink variant="primary" className="min-h-[56px] px-8 text-[16px]">Call {site.phoneDisplay}</CallLink>
            <EnquiryButton mode="book" plain choice="emergency-jump-start" timing="asap" className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-white underline-offset-4 hover:underline">
              Or send the details <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EnquiryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
