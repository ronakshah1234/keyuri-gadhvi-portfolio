"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useHireModal } from "./HireModalProvider";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Download,
  MapPin,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const reelRef = useRef<HTMLVideoElement>(null);
  const { openHireModal } = useHireModal();
  const [reelPaused, setReelPaused] = useState(false);
  const [reelMuted, setReelMuted] = useState(true);
  const { profile } = portfolioData;

  const toggleReel = async () => {
    const reel = reelRef.current;
    if (!reel) return;

    if (reel.paused) {
      await reel.play();
      setReelPaused(false);
    } else {
      reel.pause();
      setReelPaused(true);
    }
  };

  const toggleMute = () => {
    const reel = reelRef.current;
    if (!reel) return;

    reel.muted = !reel.muted;
    setReelMuted(reel.muted);
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] py-10 sm:py-14 lg:min-h-[640px] lg:py-16">
      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_right,transparent,black_65%,transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] shadow-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="font-semibold text-[var(--text)]">
              {profile.positioning}
            </span>
            <span aria-hidden="true" className="text-[var(--border)]">
              |
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
              {profile.location}
            </span>
          </div>

          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
            Portfolio / 2026
          </p>
          <h1 className="max-w-[620px] text-[2.75rem] font-extrabold leading-[0.96] text-[var(--text)] sm:text-5xl lg:text-[4.25rem]">
            I grow social brands that{" "}
            <span className="text-[var(--accent)]">convert</span>
            {" "}and build lasting audience attention.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {profile.heroBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={profile.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#19213a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#19213a]/10 transition-transform hover:-translate-y-0.5"
            >
              <span>{profile.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={(event) => openHireModal(event.currentTarget)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all active:scale-[0.98] hover:border-[var(--accent)]"
            >
              <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{profile.secondaryCta.label}</span>
            </button>

            <a
              href={profile.resume.url}
              download
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]">
              {profile.experienceBadge}
            </span>
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
              Paid + Organic Social
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]">
              Brand + Community
            </span>
          </div>
        </div>

        {/* Social Media Work Preview */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:justify-self-end"
        >
          <Link
            href="#showcase"
            aria-label="View social media reel showcase"
            className="group relative mx-auto block aspect-[9/16] max-h-[520px] w-full max-w-[310px] overflow-hidden rounded-[1.5rem] border-[7px] border-[var(--surface)] bg-[#111113] shadow-[0_18px_50px_rgba(42,67,112,0.16)] ring-1 ring-[var(--border)]"
          >
            <video
              ref={reelRef}
              src="/WhatsApp%20Video%202026-12-11%20at%2011.51.33%20AM.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
            <div className="absolute right-4 top-16 flex flex-col gap-2">
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  void toggleReel();
                }}
                aria-label={reelPaused ? "Play hero reel" : "Pause hero reel"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-transform hover:scale-105"
              >
                {reelPaused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  toggleMute();
                }}
                aria-label={reelMuted ? "Unmute hero reel" : "Mute hero reel"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-transform hover:scale-105"
              >
                {reelMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
              <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] backdrop-blur-sm">
                Social Work
              </span>
              <span className="rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                Tierce India
              </span>
            </div>
            <div className="absolute bottom-5 left-4 right-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                AI &amp; Business Campaign
              </p>
              <p className="mt-2 max-w-[240px] text-lg font-extrabold leading-tight text-white sm:text-xl">
                Technology explained for modern businesses.
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
