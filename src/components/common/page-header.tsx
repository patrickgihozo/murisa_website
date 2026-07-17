import { Container } from "@/components/ui/container";
import { ImigongoBand } from "@/components/common/imigongo-band";
import { ImigongoMotif } from "@/components/common/imigongo-motif";

interface PageHeaderProps { eyebrow?: string; title: string; description: string; }

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden bg-primary py-16 text-white sm:py-20" data-page={title}>
      <ImigongoMotif className="absolute -right-10 -top-12 -z-10 size-44 rotate-6 opacity-20 sm:right-8 sm:size-52" tone="yellow" />
      <ImigongoMotif className="absolute -bottom-16 right-1/4 -z-10 hidden size-36 -rotate-12 opacity-15 lg:block" variant="triangles" tone="green" />
      <Container className="relative">
        {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-primary-muted">{description}</p>
      </Container>
      <ImigongoBand className="absolute inset-x-0 bottom-0" />
    </header>
  );
}
