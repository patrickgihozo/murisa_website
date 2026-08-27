import Image from "next/image";

import { ContentCard } from "@/components/ui/content-card";
import type { NewsArticle } from "@/types/content";

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <ContentCard className="h-full overflow-hidden p-0">
      {article.image && (
        <div className="relative aspect-[16/10] bg-primary-muted">
          <Image src={article.image} alt={article.imageAlt || article.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="rounded-full bg-primary-muted px-3 py-1 text-primary">{article.category}</span>
          <time className="text-foreground-muted">{article.date}</time>
        </div>
        <h3 className="mt-4 text-xl font-bold">{article.title}</h3>
        <p className="mt-3 text-foreground-muted">{article.excerpt}</p>
      </div>
    </ContentCard>
  );
}
