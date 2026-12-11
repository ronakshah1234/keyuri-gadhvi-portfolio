"use client";

import {
  Briefcase,
  GraduationCap,
  LineChart,
  Palette,
  Target,
} from "lucide-react";
import { portfolioData, type ToolGroup } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

function ToolGroupIcon({ category }: { category: ToolGroup["category"] }) {
  switch (category) {
    case "Strategy":
      return <Target className="h-5 w-5" aria-hidden="true" />;
    case "Design":
      return <Palette className="h-5 w-5" aria-hidden="true" />;
    case "Analytics":
      return <LineChart className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ToolsAndHybridSection() {
  const { experience, education, toolGroups } = portfolioData;

  return (
    <>
      {/* 7. TOOLS & TECH STACK GRID */}
      <section id="skills" className="border-b border-[var(--border)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Skills &amp; Tools
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
                Built for campaign velocity and consistent brand growth.
              </h2>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {toolGroups.map((group, idx) => (
              <FadeIn key={group.category} delay={idx * 0.05}>
                <div className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <ToolGroupIcon category={group.category} />
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-[var(--text)]">
                        {group.category}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {group.items.map((tool) => (
                      <li
                        key={tool.name}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5"
                      >
                        <p className="text-sm font-bold text-[var(--text)]">
                          {tool.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {tool.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Concise Experience & Education Timeline */}
      <section className="border-b border-[var(--border)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                    Experience &amp; Education
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[var(--text)] sm:text-3xl">
                    Verified career timeline
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text)]">
                  <GraduationCap
                    className="h-4 w-4 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    {education.degree} · {education.completed}
                  </span>
                </div>
              </div>
            </FadeIn>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {experience.map((job) => (
                <div
                  key={`${job.company}-${job.period}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {job.company}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {job.period}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-extrabold text-[var(--text)]">
                    {job.role}
                  </h4>
                  <ul className="mt-2.5 space-y-1 text-sm text-[var(--text-muted)]">
                    {job.highlights.map((point) => (
                      <li key={point}>• {point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
        </div>
      </section>
    </>
  );
}
