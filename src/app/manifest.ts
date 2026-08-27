import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MURISA — Makerere University Rwandan International Students Association",
    short_name: "MURISA",
    description: "Official MURISA website",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0878b9",
    icons: [{ src: "/brand/murisa-logo.png", sizes: "1024x1024", type: "image/png" }],
  };
}
