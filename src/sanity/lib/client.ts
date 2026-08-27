import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "@/sanity/env";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // Server-rendered pages use Next.js revalidation, so query Sanity's live API
  // instead of layering the Sanity CDN cache on top of the route cache.
  useCdn: false,
  perspective: "published",
});
