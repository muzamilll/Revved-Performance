import { stage1PriceFaq } from "../../../data/services";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { remapJobs, performanceTrustLine } from "../../../data/performance";
import { remapFaqs } from "../../../data/warranty";
import { ServicePage } from "../../../components/sections/ServicePage";
import { remapStories } from "../../../data/remapStories";

export function generateStaticParams() {
  return remapJobs.map((job) => ({ slug: job.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = remapJobs.find((j) => j.id === slug);
  if (!job) return {};
  return {
    title: job.seoTitle ?? `${job.name}, East London & Essex`,
    description: job.seoDescription ?? job.description,
    alternates: { canonical: `/performance/${job.id}` },
    // Emissions and software pages stay out of search (brief: ads and search don't point to them)
    robots: job.indexable ? undefined : { index: false, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = remapJobs.find((j) => j.id === slug);
  if (!job) notFound();
  return (
    <ServicePage
      job={job}
      tone="dark"
      parent={{ label: "Performance", href: "/performance" }}
      priceNote={job.price.startsWith("From") ? "The exact price depends on your car." : undefined}
      faqs={job.id.startsWith("stage-1") ? [stage1PriceFaq, ...remapFaqs] : remapFaqs}
      siblings={remapJobs.filter((j) => j.id !== job.id).map((j) => ({ ...j, href: `/performance/${j.id}` }))}
      path={`/performance/${job.id}`}
      trustLine={performanceTrustLine}
      story={remapStories[job.id]}
    />
  );
}
