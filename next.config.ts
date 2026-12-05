import type { NextConfig } from "next"

const removedToolRedirects = [
  "hook-maker",
  "football",
  "shorts",
  "dhamma",
].map((slug) => ({
  source: `/tools/${slug}`,
  destination: "/tools",
  permanent: true,
}))

const retiredCreditRedirect = {
  source: "/credit",
  destination: "/pricing",
  permanent: false,
}

const nextConfig: NextConfig = {
  redirects: async () => [...removedToolRedirects, retiredCreditRedirect],
}

export default nextConfig
