import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCareCategory } from "../../../data/care";
import { ServicePage } from "../../../components/sections/ServicePage";

const category = getCareCategory("diagnostics")!;

export function generateStaticParams() {
  // Only the pre-purchase inspection keeps its own page; other jobs live on /diagnostics
  return [{ job: "pre-purchase-inspection" }];
}

export const dynamicParams = false;

// Search engines show about 150 characters: cut at a word and end cleanly
function shorten(text: string, max = 150): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "") + ".";
}

export async function generateMetadata({ params }: { params: Promise<{ job: string }> }): Promise<Metadata> {
  const { job: id } = await params;
  const job = category.jobs.find((j) => j.id === id);
  if (!job) return {};
  return {
    title: job.id === "pre-purchase-inspection" ? "Pre-Purchase Car Inspection, East London & Essex" : `${job.name}, East London & Essex`,
    description: shorten(`${job.name} at your home or work across East London & Essex, ${job.price.toLowerCase()}. ${job.description}`),
    alternates: { canonical: `/diagnostics/${job.id}` },
  };
}

export default async function Page({ params }: { params: Promise<{ job: string }> }) {
  const { job: id } = await params;
  const job = category.jobs.find((j) => j.id === id);
  if (!job) notFound();
  return (
    <ServicePage
      job={job}
      tone="plum"
      parent={{ label: category.name, href: "/diagnostics" }}
      priceNote={job.basis.startsWith(job.price) ? job.basis.slice(job.price.length).replace(/^\.\s*/, "") || undefined : job.basis}
      faqs={category.faqs}
      siblings={category.jobs.filter((j) => j.id !== job.id).map((j) => ({ ...j, href: `/diagnostics#${j.id}` }))}
      path={`/diagnostics/${job.id}`}
      trustLine={category.trustLine}
    />
  );
}
