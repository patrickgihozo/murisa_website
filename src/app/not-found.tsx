import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main id="main-content" className="grid flex-1 place-items-center bg-surface-blue py-24 text-center">
      <Container>
        <p className="eyebrow">404 — Page not found</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">This page is not part of the map</h1>
        <p className="body-large mx-auto mt-5 max-w-xl">The address may have changed, or the page may no longer exist.</p>
        <Link className="button button-primary mt-8" href="/">Return home</Link>
      </Container>
    </main>
  );
}
