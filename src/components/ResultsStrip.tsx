"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { portfolioData, type ResultMetric } from "@/data/portfolio";

function AnimatedCounterValue({ metric }: { metric: ResultMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (
      !isInView ||
      metric.isPlaceholder ||
      metric.numericTarget === undefined ||
      prefersReducedMotion
    ) {
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(eased * (metric.numericTarget ?? 0)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, metric.isPlaceholder, metric.numericTarget, prefersReducedMotion]);

  if (!metric.isPlaceholder && metric.numericTarget !== undefined) {
    const shownValue = prefersReducedMotion ? metric.numericTarget : displayCount;
    return (
      <div
        ref={ref}
        className="text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl"
      >
        {shownValue}
        {metric.suffix ?? ""}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`font-mono text-lg font-bold tracking-tight text-[var(--accent)] transition-all duration-500 sm:text-xl ${
        isInView || prefersReducedMotion
          ? "translate-y-0 opacity-100"
          : "translate-y-2 opacity-0"
      }`}
    >
      {metric.value}
    </div>
  );
}

export function ResultsStrip() {
  return (
    <section
      aria-label="Key results overview"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
            Impact Snapshot
          </p>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--text)]">
            Verified work · Results in progress
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.resultsStrip.map((metric) => (
            <div
              key={metric.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_10px_30px_rgba(50,76,120,0.05)]"
            >
              <div>
                <AnimatedCounterValue metric={metric} />
                <p className="mt-2 text-sm font-bold text-[var(--text)]">
                  {metric.label}
                </p>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
