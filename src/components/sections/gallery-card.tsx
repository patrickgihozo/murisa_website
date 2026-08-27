"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { GalleryAlbum } from "@/types/content";

export function GalleryCard({ album }: { album: GalleryAlbum }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = album.photos ?? [];
  const isOpen = activeIndex !== null && photos.length > 0;

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => current === null ? 0 : (current + 1) % photos.length);
      if (event.key === "ArrowLeft") setActiveIndex((current) => current === null ? 0 : (current - 1 + photos.length) % photos.length);
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, photos.length]);

  const activePhoto = activeIndex === null ? undefined : photos[activeIndex];

  return <>
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <button className={`relative grid aspect-[4/3] w-full place-items-center bg-gradient-to-br ${album.tone} ${photos.length ? "cursor-zoom-in" : "cursor-default"}`} type="button" onClick={() => photos.length && setActiveIndex(0)} disabled={!photos.length} aria-label={photos.length ? `View ${album.title} photos` : `${album.title} has no uploaded photos`}>
        {album.image ? <Image src={album.image} alt={album.imageAlt || album.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover"/> : <span className="text-5xl text-white/80" aria-hidden="true">▧</span>}
        {photos.length > 0 && <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-sm font-bold text-white">View album</span>}
      </button>
      <div className="p-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">{album.count} photos</p><h3 className="mt-2 text-xl font-bold">{album.title}</h3><p className="mt-2 text-foreground-muted">{album.description}</p></div>
    </article>

    {isOpen && activePhoto && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={`${album.title} photo viewer`} onClick={() => setActiveIndex(null)}>
      <div className="relative flex h-full w-full max-w-6xl flex-col" onClick={(event) => event.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4 text-white"><div><h2 className="font-bold">{album.title}</h2><p className="text-sm text-white/75">Photo {activeIndex + 1} of {photos.length}</p></div><button className="grid size-11 place-items-center rounded-full bg-white/15 text-2xl hover:bg-white/25" type="button" onClick={() => setActiveIndex(null)} aria-label="Close photo viewer">×</button></div>
        <div className="relative min-h-0 flex-1"><Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="100vw" className="object-contain" priority/></div>
        {photos.length > 1 && <div className="mt-4 flex justify-center gap-4"><button className="button bg-white text-foreground hover:bg-primary-muted" type="button" onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)}>← Previous</button><button className="button bg-white text-foreground hover:bg-primary-muted" type="button" onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}>Next →</button></div>}
      </div>
    </div>}
  </>;
}
