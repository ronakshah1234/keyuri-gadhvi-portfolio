import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, ExternalLink, Layers, Wrench } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioData.caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = portfolioData.caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${study.title} — ${study.clientOrCompany}`,
    description: study.summary,
    alternates: {
      canonical: `/work/${study.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = portfolioData.caseStudies.findIndex(
    (item) => item.slug === slug
  );

  if (currentIndex === -1) {
    notFound();
  }

  const study = portfolioData.caseStudies[currentIndex];
  const nextStudy =
    portfolioData.caseStudies[
      (currentIndex + 1) % portfolioData.caseStudies.length
    ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <main id="main-content" className="py-12 sm:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all case studies</span>
          </Link>

          <header className="mt-6 border-b border-[var(--border)] pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--accent-soft)] px-3.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {study.clientOrCompany}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {study.timeframe}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-3 text-base font-medium text-[var(--text-muted)]">
              Role: <span className="text-[var(--text)]">{study.role}</span>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">
              {study.summary}
            </p>

            {study.instagramAccounts?.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {study.instagramAccounts.map((account) => (
                  <span
                    key={account.url}
                    className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text)]"
                  >
                    Instagram · @{account.url.split("/").filter(Boolean).pop()}
                  </span>
                ))}
              </div>
            ) : null}
            {study.websiteUrls?.length ? (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
                {study.websiteUrls.map((website) => (
                  <span key={website.url}>Website · <a href={website.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--accent)] hover:underline">{website.label}</a></span>
                ))}
              </div>
            ) : study.websiteUrl ? (
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                Website · <a href={study.websiteUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--accent)] hover:underline">{study.websiteUrl}</a>
              </p>
            ) : null}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Platforms
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {study.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text)]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Headline Metric
                </p>
                <p className="mt-2 font-mono text-sm font-bold text-[var(--accent)]">
                  {study.headlineMetric}
                </p>
              </div>
            </div>
          </header>

          <div className="mt-10 space-y-10">
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                01. The Challenge
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--text-muted)]">
                {study.challenge}
              </p>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                02. The Strategy
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--text-muted)]">
                {study.strategy}
              </p>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                03. Execution
              </h2>
              <ul className="mt-3 space-y-2.5">
                {study.execution.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--text)]"
                  >
                    <Layers
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                04. Results{" "}
                {study.isPlaceholderMetrics ? "(Replace Placeholders)" : ""}
              </h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                {study.results.map((result) => (
                  <li
                    key={result}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-xs font-semibold leading-relaxed text-[var(--text)]"
                  >
                    {result}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h2 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                <Wrench className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Tools &amp; Stack Used
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.toolsUsed.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold text-[var(--text)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <span>Discuss a similar campaign</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={`/work/${nextStudy.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
            >
              <span>Next: {nextStudy.clientOrCompany}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
