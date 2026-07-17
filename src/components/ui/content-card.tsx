import type { ComponentPropsWithoutRef } from "react";

export function ContentCard({ className = "", ...props }: ComponentPropsWithoutRef<"article">) {
  return <article className={`rounded-2xl border border-border bg-surface p-6 shadow-sm ${className}`} {...props} />;
}
