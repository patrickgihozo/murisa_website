type MotifVariant = "diamond" | "steps" | "triangles";
type MotifTone = "yellow" | "green" | "blue" | "mixed";

interface ImigongoMotifProps { className?: string; variant?: MotifVariant; tone?: MotifTone; }

const tones: Record<MotifTone, string> = { yellow: "text-accent", green: "text-heritage-green", blue: "text-secondary", mixed: "text-accent" };

/** Decorative, code-native motif inspired by Rwanda's geometric Imigongo art. */
export function ImigongoMotif({ className = "", variant = "diamond", tone = "mixed" }: ImigongoMotifProps) {
  const shared = { className: `${tones[tone]} ${className}`, "aria-hidden": true, focusable: false, viewBox: "0 0 160 160", fill: "none", xmlns: "http://www.w3.org/2000/svg" } as const;
  if (variant === "steps") return <svg {...shared}><path d="M8 34 40 66 72 34l32 32 32-32 16 16" stroke="currentColor" strokeWidth="9"/><path d="M8 62 40 94 72 62l32 32 32-32 16 16" stroke={tone === "mixed" ? "var(--color-primary-light)" : "currentColor"} strokeWidth="9"/><path d="M8 90 40 122 72 90l32 32 32-32 16 16" stroke={tone === "mixed" ? "var(--color-secondary)" : "currentColor"} strokeWidth="9"/></svg>;
  if (variant === "triangles") return <svg {...shared}><path d="M8 24h144l-24 40 24 40H8l24-40L8 24Z" stroke="currentColor" strokeWidth="8"/><path d="m32 64 24-40 24 40 24-40 24 40-24 40-24-40-24 40-24-40Z" fill={tone === "mixed" ? "var(--color-primary-light)" : "currentColor"}/><path d="M8 128h144" stroke={tone === "mixed" ? "var(--color-secondary)" : "currentColor"} strokeWidth="10"/></svg>;
  return <svg {...shared}><path d="m80 8 72 72-72 72L8 80 80 8Z" stroke="currentColor" strokeWidth="8"/><path d="m80 32 48 48-48 48-48-48 48-48Z" stroke={tone === "mixed" ? "var(--color-primary-light)" : "currentColor"} strokeWidth="8"/><path d="m80 57 23 23-23 23-23-23 23-23Z" fill={tone === "mixed" ? "var(--color-secondary)" : "currentColor"}/></svg>;
}
