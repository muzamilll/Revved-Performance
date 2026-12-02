import * as React from "react";
import Link from "next/link";
import { Container } from "../layout/layout-primitives";
import { PromiseRow } from "./shared";
import { HeaderImage, hasHeaderSlot } from "./HeaderImage";
import { Img } from "../ui/Img";
import { cn } from "../../lib/utils";

// The hero for every inner page: breadcrumb, chip, heading, intro, and a price box on the right.
// Plum for car care and offers; dark for Performance. Same structure either way.
export function PageHero({
  tone = "plum",
  crumb,
  parents = [],
  chip,
  title,
  intro,
  aside,
  promises,
  image,
  backdrop,
  visual,
}: {
  tone?: "plum" | "dark";
  crumb: string;
  parents?: { label: string; href: string }[];   // breadcrumb steps between Home and this page
  chip?: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  aside?: React.ReactNode;
  promises?: string[];
  image?: { name: string; alt: string };   // page header image (public/images/headers/<name>.webp)
  backdrop?: { src: string; alt: string; focus?: string };   // a photo filling the whole hero, text over it
  visual?: React.ReactNode;   // an animation in the header image's place
}) {
  const withImage = !backdrop && (!!visual || (!!image && hasHeaderSlot(image.name)));
  const heading = (
    <>
      {chip && (
        <p className="hero-rise" style={{ "--i": 1 } as React.CSSProperties}>
          <span className="inline-block rounded-sm bg-plate px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">{chip}</span>
        </p>
      )}
      <h1 className="hero-rise mt-4 max-w-[17ch] text-[clamp(2.25rem,9.4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-balance" style={{ "--i": 2 } as React.CSSProperties}>
        {title}
      </h1>
      <div className="hero-rise mt-4 max-w-[34rem] text-[17px] leading-relaxed text-white/80 lg:text-[18px]" style={{ "--i": 3 } as React.CSSProperties}>
        {intro}
      </div>
    </>
  );
  return (
    <section
      className={cn("relative isolate overflow-hidden text-white", tone === "plum" ? "bg-plum" : "bg-dark")}
      style={
        tone === "dark" && !backdrop
          ? { backgroundImage: "radial-gradient(ellipse 900px 520px at 70% 0%, rgba(105,60,86,0.85), rgba(105,60,86,0) 70%)" }
          : undefined
      }
    >
      {backdrop && (
        // Phones: the whole photo, uncropped, above the words. Wider screens: it fills the hero.
        <div className="relative aspect-[3/2] w-full md:absolute md:inset-0 md:-z-20 md:aspect-auto">
          <Img src={backdrop.src} alt={backdrop.alt} fill preload sizes="100vw" className="object-cover" style={{ objectPosition: backdrop.focus ?? "50% 50%" }} />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(21,11,18,1)_0%,rgba(21,11,18,0)_35%)] md:bg-[linear-gradient(to_right,rgba(21,11,18,0.95)_25%,rgba(21,11,18,0.6)_55%,rgba(21,11,18,0.15)_100%)]" />
        </div>
      )}
      <Container className={cn("pt-5 pb-8 lg:pt-10 lg:pb-12", backdrop && "pt-0 md:pt-10 lg:min-h-[640px] lg:pt-16")}>
        <nav aria-label="Breadcrumb" className="hero-rise text-[13px] text-white/70" style={{ "--i": 0 } as React.CSSProperties}>
          <ol className="flex min-w-0 items-center gap-2">
            <li><Link href="/" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-white hover:underline">Home</Link></li>
            {parents.map((p) => (
              <li key={p.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href={p.href} className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-white hover:underline">{p.label}</Link>
              </li>
            ))}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="min-w-0 truncate font-semibold text-white">{crumb}</li>
          </ol>
        </nav>

        {withImage ? (
          // With a header image: text and price box on the left, image on the right.
          // On phones the price box stays in the first screen and the image follows it.
          <div className="mt-2 grid gap-8 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
            <div>
              {heading}
              {aside && <div className="hero-rise mt-8 max-w-[25rem]" style={{ "--i": 4 } as React.CSSProperties}>{aside}</div>}
            </div>
            {visual ?? <HeaderImage name={image!.name} alt={image!.alt} />}
          </div>
        ) : (
          <div className={cn("mt-2 grid gap-8 lg:mt-6 lg:items-end lg:gap-16", aside && "lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]")}>
            <div>{heading}</div>
            {aside && <div className="hero-rise" style={{ "--i": 4 } as React.CSSProperties}>{aside}</div>}
          </div>
        )}

        {promises && <PromiseRow items={promises} />}
      </Container>
    </section>
  );
}

// The price box in a page hero
export function HeroPriceBox({ label, price, note, children }: { label: string; price: string; note?: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/20 bg-white/[0.08] p-5 lg:p-6">
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">{label}</p>
      <p className="mt-1.5 text-[32px] font-bold leading-tight tracking-[-0.02em] text-plate lg:text-[36px]">{price}</p>
      {note && <p className="mt-2 text-[14px] leading-relaxed text-white/75">{note}</p>}
      {children && <div className="mt-5 flex flex-col gap-2.5">{children}</div>}
    </div>
  );
}
