import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { areas, areaTowns } from "../../data/areas";
import { PageHero } from "../../components/sections/PageHero";
import { Band, cardClass, cardInteractive } from "../../components/sections/Band";
import { CoverageMap } from "../../components/sections/personality";
import { FinalCall } from "../../components/sections/shared";
import { cn } from "../../lib/utils";

export const metadata: Metadata = {
  title: "Areas We Cover: Mobile Mechanic, East London & Essex",
  description: "Our mobile mechanics cover anywhere within 20 miles of Ilford: East London, Romford, Essex, North London, Hertfordshire, South East London and Kent.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumb="Areas we cover"
        title="Is your car in our area?"
        intro={<p>Our mobile mechanics cover anywhere within 20 miles of Ilford, 7am to midnight. Pick your area to see how it works where you are.</p>}
      />
      <Band>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-14">
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className={cn(cardClass.cream, cardInteractive, "group flex h-full flex-col gap-3 p-6 hover:border-ink/40")}>
                  <span className="text-[21px] font-semibold leading-snug tracking-[-0.01em]">{a.name}</span>
                  <span className="text-[15px] leading-relaxed text-ink-soft">{areaTowns(a).join(", ")}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[15px] font-semibold text-plum">
                    See this area
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <CoverageMap />
        </div>
      </Band>
      <FinalCall />
    </>
  );
}
