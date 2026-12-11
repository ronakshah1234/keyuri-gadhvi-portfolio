import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-[var(--text)]">
            {profile.name} · {profile.role}
          </p>
          <p className="mt-1">
            {profile.location} · Digital Marketing Portfolio
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-medium">
          <Link href="/#work" className="hover:text-[var(--text)]">
            Case Studies
          </Link>
          <Link href="/#showcase" className="hover:text-[var(--text)]">
            Showcase
          </Link>
          <Link href="/#skills" className="hover:text-[var(--text)]">
            Skills
          </Link>
          <Link href="/#contact" className="hover:text-[var(--text)]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
