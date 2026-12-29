import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Real photography served from Unsplash's CDN (data/photos.ts)
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  async redirects() {
    return [
      // Offers live on one page and remaps on /performance; old links land on the right page.
      // Permanent (308) since launch, so search engines move the old pages over.
      { source: "/offers/:slug", destination: "/offers", permanent: true },
      { source: "/for-garages", destination: "/business", permanent: true },
      // The old services pages: each service now has one home
      { source: "/services", destination: "/performance", permanent: true },
      { source: "/services/pre-purchase-inspection", destination: "/diagnostics/pre-purchase-inspection", permanent: true },
      { source: "/services/pre-mot-check", destination: "/diagnostics#pre-mot-check", permanent: true },
      { source: "/services/vehicle-diagnostics", destination: "/diagnostics#vehicle-diagnostics", permanent: true },
      // 28 Nov: car care jobs live on their category page (no separate job pages), except the
      // pre-purchase inspection, which keeps its own page (different buyer, different search).
      { source: "/batteries/:job", destination: "/batteries#:job", permanent: true },
      { source: "/servicing/dpf-service", destination: "/dpf-cleaning", permanent: true },
      { source: "/servicing/:job", destination: "/servicing#:job", permanent: true },
      { source: "/brakes/:job", destination: "/brakes#:job", permanent: true },
      { source: "/diagnostics/:job((?!pre-purchase-inspection$).*)", destination: "/diagnostics#:job", permanent: true },
      { source: "/services/:slug", destination: "/performance/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
