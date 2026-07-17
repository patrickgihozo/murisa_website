interface SectionHeadingProps { eyebrow?: string; title: string; description?: string; centered?: boolean; }

export function SectionHeading({ eyebrow, title, description, centered = false }: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="heading-2 mt-3">{title}</h2>
      {description && <p className="body-large mt-4">{description}</p>}
    </div>
  );
}
