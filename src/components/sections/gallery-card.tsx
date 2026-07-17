import type { GalleryAlbum } from "@/types/content";

export function GalleryCard({ album }: { album: GalleryAlbum }) {
  return <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"><div className={`grid aspect-[4/3] place-items-center bg-gradient-to-br ${album.tone}`}><span className="text-5xl text-white/80" aria-hidden="true">◫</span></div><div className="p-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">{album.count} photos</p><h3 className="mt-2 text-xl font-bold">{album.title}</h3><p className="mt-2 text-foreground-muted">{album.description}</p></div></article>;
}
