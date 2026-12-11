"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  Wrench,
} from "lucide-react";
import { portfolioData, type CaseStudy } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <FadeIn delay={index * 0.05}>
      <article className="group flex h-full flex-col justify-between rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_40px_rgba(50,76,120,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8c9e8] sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#19213a] px-3 py-1 font-mono text-xs font-semibold text-white">
              {study.clientOrCompany}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {study.timeframe}
            </span>
          </div>

          <h3 className="mt-4 max-w-md text-2xl font-extrabold leading-[1.05] text-[var(--text)] sm:text-3xl">
            {study.title}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
            {study.role}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {study.summary}
          </p>

          <div className="mt-5 rounded-xl border border-[#dce5f3] bg-[var(--surface-muted)] px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Headline Outcome
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-[var(--text)] sm:text-sm">
              {study.headlineMetric}
            </p>
          </div>

          {study.instagramAccounts?.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {study.instagramAccounts.map((account) => (
                <span
                  key={account.url}
                  className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text)]"
                >
                  Instagram · @{account.url.split("/").filter(Boolean).pop()}
                </span>
              ))}
            </div>
          ) : null}
          {study.websiteUrls?.length ? (
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
              {study.websiteUrls.map((website) => (
                <span key={website.url}>
                  Website · <span className="font-semibold text-[var(--text)]">{website.label} · {website.url.replace(/^https?:\/\//, "")}</span>
                </span>
              ))}
            </div>
          ) : study.websiteUrl ? (
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Website · <span className="font-semibold text-[var(--text)]">{study.websiteUrl}</span>
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {study.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--text)]"
              >
                {platform}
              </span>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                id={`case-details-${study.slug}`}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, height: 0 }
                }
                animate={{ opacity: 1, height: "auto" }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-5 text-sm">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      Challenge
                    </h4>
                    <p className="mt-1 leading-relaxed text-[var(--text-muted)]">
                      {study.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      Strategy
                    </h4>
                    <p className="mt-1 leading-relaxed text-[var(--text-muted)]">
                      {study.strategy}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      Execution
                    </h4>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[var(--text-muted)]">
                      {study.execution.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      Results{" "}
                      {study.isPlaceholderMetrics ? "(Replace Placeholders)" : ""}
                    </h4>
                    <ul className="mt-1.5 space-y-1 font-mono text-xs text-[var(--text)]">
                      {study.results.map((result) => (
                        <li key={result}>• {result}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                      Tools Used
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {study.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-[var(--surface-muted)] px-2 py-1 text-xs font-medium text-[var(--text)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={`case-details-${study.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
          >
            <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{expanded ? "Hide breakdown" : "Expand breakdown"}</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href={`/work/${study.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
          >
            <span>Full case study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </FadeIn>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="work" className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Selected Case Studies
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
              Strategy to execution, across tech &amp; brand channels.
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              Expand any card for the full Challenge → Strategy → Execution →
              Results breakdown, or open its standalone page.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portfolioData.caseStudies.map((study, index) => (
            <CaseStudyCard key={study.slug} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
