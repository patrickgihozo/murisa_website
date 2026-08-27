import { albums as fallbackAlbums } from "@/constants/content";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import type { GalleryAlbum } from "@/types/content";

type SanityAlbum = {
  title: string;
  description?: string;
  photos?: Array<Parameters<typeof urlForImage>[0] & { alt?: string }>;
};

const query = `*[_type == "galleryAlbum"] | order(eventDate desc) {title, description, photos}`;

export async function getGalleryAlbums(): Promise<readonly GalleryAlbum[]> {
  if (!isSanityConfigured) return fallbackAlbums;
  try {
    const documents = await sanityClient.fetch<SanityAlbum[]>(query, {}, { next: { revalidate: 60 } });
    if (!documents.length) return fallbackAlbums;
    return documents.map((album, index) => {
      const photos = (album.photos ?? []).map((photo, photoIndex) => ({
        src: urlForImage(photo).width(1600).fit("max").url(),
        alt: photo.alt?.trim() || `${album.title} photo ${photoIndex + 1}`,
      }));
      return {
      title: album.title,
      description: album.description?.trim() || "Moments from the MURISA community.",
      count: album.photos?.length ?? 0,
      tone: ["from-primary to-primary-light", "from-secondary to-primary", "from-warning to-accent"][index % 3],
        image: album.photos?.[0] ? urlForImage(album.photos[0]).width(900).height(675).fit("crop").url() : undefined,
        imageAlt: album.photos?.[0]?.alt,
        photos,
      };
    });
  } catch {
    return fallbackAlbums;
  }
}
