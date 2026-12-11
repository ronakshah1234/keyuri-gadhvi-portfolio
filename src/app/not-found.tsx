import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <main
        id="main-content"
        className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
          404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[var(--text)]">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          The page or case study you requested doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return home</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
