import type { NewsArticle } from "@/types/content";
import { ContentCard } from "@/components/ui/content-card";

export function NewsCard({ article }: { article: NewsArticle }) {
  return <ContentCard className="h-full"><div className="flex flex-wrap items-center gap-3 text-xs font-bold"><span className="rounded-full bg-primary-muted px-3 py-1 text-primary">{article.category}</span><time className="text-foreground-muted">{article.date}</time></div><h3 className="mt-4 text-xl font-bold">{article.title}</h3><p className="mt-3 text-foreground-muted">{article.excerpt}</p></ContentCard>;
}
