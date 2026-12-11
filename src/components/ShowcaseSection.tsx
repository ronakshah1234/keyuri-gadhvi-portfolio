"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, Smartphone, X } from "lucide-react";
import {
  portfolioData,
  type ContentFormat,
  type ShowcaseItem,
} from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

const FILTER_OPTIONS: Array<"All" | ContentFormat> = [
  "All",
  "Reels/Shorts",
  "Carousels",
  "Static posts",
  "Stories",
  "Paid ad creatives",
];

export function ShowcaseSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | ContentFormat>(
    "All"
  );
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedItem(null);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedItem]);

  const filteredItems =
    activeFilter === "All"
      ? portfolioData.showcaseItems
      : portfolioData.showcaseItems.filter(
          (item) => item.category === activeFilter
        );

  return (
    <section
      id="showcase"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                Content Showcase
              </p>
              <h2 className="mt-3 max-w-xl text-4xl font-extrabold leading-[1.02] text-[var(--text)] sm:text-5xl">
                Native formats built for feeds, not templates.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
                A selection of brand conversations, product education, campaign content, and workplace stories built for social feeds.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter content showcase by format"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "bg-[#19213a] text-white"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Phone-Frame Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_16px_40px_rgba(50,76,120,0.07)] transition-all hover:-translate-y-1 hover:border-[#b8c9e8]"
            >
              {/* Phone Frame Mockup */}
              <div className="mx-auto w-full max-w-[260px] rounded-[2rem] border-2 border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-sm">
                <div className="mx-auto mb-2 flex h-1.5 w-14 items-center justify-center rounded-full bg-[var(--border)]" />
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Preview ${item.title}`}
                  className="group relative block w-full overflow-hidden rounded-[1.4rem] bg-zinc-950 text-left"
                >
                  <div className="relative aspect-[9/14] w-full overflow-hidden">
                    {item.videoUrl ? (
                      <video
                        src={item.videoUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={`${item.title} — ${item.category} preview`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <Image
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.category} preview`}
                        fill
                        sizes="(max-width: 640px) 260px, 260px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-3 opacity-95">
                    <span className="rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                      {item.platform}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow">
                      {item.category === "Reels/Shorts" ? (
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </button>
              </div>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.metricBadge}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold leading-tight text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    Inspect preview
                  </button>
                  <div className="flex flex-col items-end gap-1 text-right">
                    {item.accountLabel ? (
                      <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
                        Instagram · {item.accountLabel}
                      </span>
                    ) : null}
                    {item.websiteUrl ? (
                      <span className="text-[11px] text-[var(--text-muted)]">
                        Website · {item.websiteUrl}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Preview Lightbox Modal (Supports YouTube Embed or Image + External Link) */}
      {selectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm md:items-center"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative my-auto grid max-h-[calc(100vh-2rem)] w-full max-w-5xl overflow-y-auto border border-[var(--border)] bg-[var(--surface)] shadow-2xl md:grid-cols-[minmax(320px,0.9fr)_minmax(280px,1.1fr)] md:overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close preview modal"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex min-h-[320px] items-center justify-center bg-black p-3 md:min-h-[620px]">
              {selectedItem.videoUrl ? (
                <video
                  src={selectedItem.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={selectedItem.title}
                  className="h-[55vh] max-h-[620px] w-full max-w-[360px] rounded-lg object-contain md:h-[70vh]"
                />
              ) : selectedItem.youtubeEmbedId ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${selectedItem.youtubeEmbedId}`}
                    title={selectedItem.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  width={360}
                  height={560}
                  className="h-auto max-h-[620px] w-full max-w-[360px] rounded-lg object-contain"
                />
              )}
            </div>

            <div className="flex flex-col justify-between p-6 pr-14 sm:p-8 md:min-h-[620px] md:p-10">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {selectedItem.category} · {selectedItem.platform}
                </span>
                <h3
                  id="showcase-modal-title"
                  className="mt-4 max-w-md text-3xl font-extrabold leading-[1.05] text-[var(--text)] sm:text-4xl"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)]">
                  {selectedItem.caption}
                </p>
              </div>

              <div className="mt-10 border-t border-[var(--border)] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {selectedItem.metricBadge}
                  </span>
                  <div className="flex flex-col items-end gap-1 text-right">
                    {selectedItem.accountLabel ? (
                      <span className="font-mono text-xs font-semibold text-[var(--text)]">
                        Instagram · {selectedItem.accountLabel}
                      </span>
                    ) : null}
                    {selectedItem.websiteUrl ? (
                      <span className="text-xs text-[var(--text-muted)]">
                        Website · {selectedItem.websiteUrl}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
