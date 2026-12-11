"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { useHireModal } from "./HireModalProvider";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Showcase", href: "/#showcase" },
  { label: "Process", href: "/#process" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const { openHireModal } = useHireModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);

      const sections = navItems
        .map((item) => item.href.split("#")[1])
        .filter(Boolean);

      let current = sections[0];
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)]/80 bg-[var(--bg)]/92 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 bg-[var(--accent)] transition-[width] duration-100"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#19213a] text-xs font-extrabold text-white">
            {portfolioData.profile.monogram}
          </span>
          <span className="hidden xs:inline sm:inline">
            {portfolioData.profile.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            item.label === "Contact" ? (
              <button
                key={item.href}
                type="button"
                onClick={(event) => openHireModal(event.currentTarget)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.href.split("#")[1]
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.href.split("#")[1]
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={(event) => openHireModal(event.currentTarget)}
            className="hidden items-center gap-1.5 rounded-full bg-[#19213a] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#19213a]/10 transition-transform active:scale-[0.98] hover:-translate-y-0.5 sm:inline-flex"
          >
            <span>Hire me</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navItems.map((item) => (
              item.label === "Contact" ? (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.requestAnimationFrame(() => {
                      const menuButton = document.querySelector<HTMLElement>('button[aria-label="Open navigation menu"]');
                      openHireModal(menuButton);
                    });
                  }}
                  className="rounded-lg px-2 py-1.5 text-left text-base font-medium text-[var(--text)] hover:bg-[var(--surface-muted)]"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-2 py-1.5 text-base font-medium hover:bg-[var(--surface-muted)] ${
                    activeSection === item.href.split("#")[1]
                      ? "text-[var(--accent)]"
                      : "text-[var(--text)]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.requestAnimationFrame(() => {
                  const menuButton = document.querySelector<HTMLElement>('button[aria-label="Open navigation menu"]');
                  openHireModal(menuButton);
                });
              }}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>Hire me / Book a call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
