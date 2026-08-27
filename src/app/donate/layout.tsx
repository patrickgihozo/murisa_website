import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support MURISA's student, cultural, and community initiatives.",
  alternates: { canonical: "/donate" },
};

export default function DonateLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
