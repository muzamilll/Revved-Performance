import { MetadataRoute } from "next";
import { careCategories } from "../data/care";
import { remapJobs } from "../data/performance";
import { guides } from "../data/guides";
import { towns } from "../data/towns";
import { absoluteUrl } from "../lib/seo";

// Dates appear only where we know them (guides). Stamping every page with the build date
// teaches search engines to ignore the dates altogether.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/mobile-mechanic",
    ...careCategories.map((c) => `/${c.slug}`),
    "/dpf-cleaning",
    "/diagnostics/pre-purchase-inspection",
    "/performance",
    ...remapJobs.filter((j) => j.indexable).map((j) => `/performance/${j.id}`),
    ...towns.map((t) => `/mobile-mechanic/${t.slug}`),
    "/offers",
    "/business",
    "/about",
    "/guides",
  ];
  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...guides.map((g) => ({ url: absoluteUrl(`/guides/${g.slug}`), lastModified: new Date(g.updated ?? g.published) })),
  ];
}
