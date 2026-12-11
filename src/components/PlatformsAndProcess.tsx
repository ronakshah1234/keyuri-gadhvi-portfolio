"use client";

import {
  BarChart3,
  Compass,
  PenTool,
  RefreshCw,
  Search,
  Send,
} from "lucide-react";
import { portfolioData, type PlatformExpertise } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

function PlatformIcon({ name }: { name: PlatformExpertise["name"] }) {
  switch (name) {
    case "Instagram":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "YouTube":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "X":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
  }
}

const processIcons = [
  Search,
  Compass,
  PenTool,
  Send,
  BarChart3,
  RefreshCw,
];

export function PlatformsAndProcess() {
  return (
    <>
      {/* 5. PLATFORM EXPERTISE */}
      <section className="border-b border-[var(--border)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Platform Expertise
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
                Each channel has its own algorithm—and its own job.
              </h2>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {portfolioData.platforms.map((platform, idx) => (
              <FadeIn key={platform.name} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <PlatformIcon name={platform.name} />
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {platform.handlePlaceholder}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[var(--text)]">
                      {platform.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {platform.strength}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                    {platform.focusFormats.map((format) => (
                      <span
                        key={format}
                        className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text)]"
                      >
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS SECTION */}
      <section
        id="process"
        className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Growth Workflow
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
                Six steps from audience research to conversion lift.
              </h2>
            </div>
          </FadeIn>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.process.map((step, index) => {
              const Icon = processIcons[index % processIcons.length];
              return (
                <FadeIn key={step.stepNumber} delay={index * 0.04}>
                  <li className="relative flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[var(--accent)]">
                          STEP {step.stepNumber}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-[var(--text)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[var(--border)] pt-3">
                      <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
                        Output: {step.deliverable}
                      </span>
                    </div>
                  </li>
                </FadeIn>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
