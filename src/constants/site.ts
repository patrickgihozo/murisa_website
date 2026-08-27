const deployedUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteConfig = {
  name: "MURISA",
  fullName: "Makerere University Rwandan International Students Association",
  description: "The official website of the Makerere University Rwandan International Students Association.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? deployedUrl ?? "http://localhost:3000",
  email: "murisaleadership@gmail.com",
  phone: "+256 792 791852",
  address: "Makerere University, Kampala, Uganda",
  logo: {
    src: "/brand/murisa-logo.png",
    alt: "MURISA — Makerere University Rwandan International Students Association",
  },
} as const;
