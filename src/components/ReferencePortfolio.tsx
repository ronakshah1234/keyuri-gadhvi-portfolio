"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useHireModal } from "./HireModalProvider";

const frame = "mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10";

export function ReferencePortfolio() {
  return (
    <>
      <ReferenceHeader />
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <Experience />
        <ToolsBand />
        <Closing />
      </main>
      <ReferenceFooter />
    </>
  );
}

function ReferenceHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const { openHireModal } = useHireModal();

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-lg">
      <div className={`${frame} flex h-[72px] items-center justify-between`}>
        <button type="button" onClick={() => goTo("top")} className="flex items-center gap-2 text-left">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#17173a] text-xs font-bold text-white">KG</span>
          <span className="hidden text-sm font-bold text-[var(--text)] sm:block">Keyuri Gadhvi</span>
        </button>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 text-sm text-[var(--text-muted)] md:flex">
          <button type="button" onClick={() => goTo("work")}>Work</button>
          <button type="button" onClick={() => goTo("experience")}>Experience</button>
          <button type="button" onClick={() => goTo("tools")}>Skills</button>
          <button type="button" onClick={() => goTo("contact")}>Contact</button>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button type="button" onClick={(event) => openHireModal(event.currentTarget)} className="hidden h-10 items-center gap-1.5 rounded-full bg-[#17173a] px-5 text-sm font-semibold text-white transition-transform active:scale-[0.98] sm:inline-flex">
            Hire me <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button type="button" aria-label="Open navigation menu" onClick={() => setMenuOpen(true)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] md:hidden"><Menu className="h-4 w-4" /></button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[var(--surface)]">
            <div className="flex h-[72px] items-center justify-between border-b border-[var(--border)] px-5"><span className="text-sm font-bold">Keyuri Gadhvi</span><button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"><X className="h-4 w-4" /></button></div>
            <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-8">{[["work", "Work"], ["experience", "Experience"], ["tools", "Skills"], ["contact", "Contact"]].map(([id, label]) => <button key={id} type="button" onClick={() => goTo(id)} className="border-b border-[var(--border)] py-5 text-left text-3xl font-bold">{label}</button>)}</nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { openHireModal } = useHireModal();
  return (
    <section id="top" className="overflow-hidden bg-[var(--bg)]">
      <div className={`${frame} grid items-end gap-10 pb-10 pt-14 sm:pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:pt-20`}>
        <motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Digital marketing / Ahmedabad</p>
          <h1 className="mt-5 max-w-[780px] text-[clamp(3.25rem,8.2vw,7.25rem)] font-extrabold leading-[0.86] tracking-[-0.06em] text-[var(--text)]">
            Stories that make brands matter.
          </h1>
          <p className="mt-7 max-w-[620px] text-base leading-[1.65] text-[var(--text-muted)] sm:text-xl">
            Social media strategy, content and paid campaigns for technology brands that need clarity, consistency and real audience attention.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={(event) => openHireModal(event.currentTarget)} className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-transform active:scale-[0.98]">
              Hire me <ArrowUpRight className="h-4 w-4" />
            </button>
            <a href="#work" className="inline-flex h-12 items-center rounded-full border border-[var(--border)] px-5 text-sm font-semibold text-[var(--text)]">Explore work</a>
          </div>
        </motion.div>
        <motion.div initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.08 }} className="relative mx-auto w-full max-w-[460px] lg:justify-self-end">
          <div className="aspect-[4/5] overflow-hidden rounded-[18px] bg-[#ece6ff]">
            <video src="/WhatsApp%20Video%202026-12-11%20at%2011.51.33%20AM.mp4" autoPlay muted loop playsInline preload="metadata" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-4 left-4 right-4 flex items-center justify-between rounded-[14px] border border-white/15 bg-[#17173a] px-4 py-3 text-white shadow-xl">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">Now focusing on</p><p className="mt-0.5 text-sm font-bold">Paid & organic social</p></div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#17173a]">↗</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SelectedWork() {
  const [active, setActive] = useState<(typeof portfolioData.caseStudies)[number] | null>(null);

  return (
    <section id="work" className="border-t border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24">
      <div className={frame}>
        <div className="flex items-end justify-between gap-6"><div><p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">01 / Featured work</p><h2 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">Selected projects</h2></div><p className="hidden max-w-[260px] text-sm leading-relaxed text-[var(--text-muted)] sm:block">Campaigns, short-form content and multi-platform brand work.</p></div>
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {portfolioData.caseStudies.slice(0, 3).map((study, index) => (
            <button key={study.slug} type="button" onClick={() => setActive(study)} className={`group text-left ${index === 0 ? "lg:col-span-7" : "lg:col-span-5"}`}>
              <div className={`relative overflow-hidden rounded-[14px] ${index === 0 ? "aspect-[16/10] bg-[#ece6ff]" : index === 1 ? "aspect-[16/10] bg-[#e6f4ff]" : "aspect-[16/10] bg-[#ffeceb]"}`}>
                {index === 0 ? (
                  <video src="/WhatsApp%20Video%202026-12-11%20at%2011.51.33%20AM.mp4" muted loop playsInline autoPlay preload="metadata" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-8"><div className="h-full w-full rounded-[10px] border border-black/10 bg-white/70 p-5"><div className="h-3 w-20 rounded-full bg-[#17173a]/15" /><div className="mt-5 h-7 w-2/3 rounded-md bg-[#17173a]" /><div className="mt-3 h-3 w-4/5 rounded-full bg-[var(--text-muted)]/20" /><div className="mt-8 grid grid-cols-3 gap-3"><div className="h-24 rounded-lg bg-[var(--accent)]/15" /><div className="h-24 rounded-lg bg-[#5a67d8]/15" /><div className="h-24 rounded-lg bg-black/10" /></div></div></div>
                )}
                <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#17173a] opacity-0 shadow-sm transition-opacity group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4"><div><p className="font-mono text-xs text-[var(--text-muted)]">0{index + 1} / {study.role}</p><h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{study.title}</h3></div><p className="max-w-[180px] text-right text-xs leading-relaxed text-[var(--text-muted)]">{study.clientOrCompany}</p></div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>{active ? <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setActive(null)} className="fixed inset-0 z-[80] flex justify-end bg-black/40 backdrop-blur-sm"><motion.aside role="dialog" aria-modal="true" aria-labelledby="project-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.28 }} className="h-full w-full max-w-[620px] overflow-y-auto bg-[var(--surface)] px-6 py-6 sm:px-10"><div className="flex items-center justify-between border-b border-[var(--border)] pb-5"><span className="font-mono text-xs text-[var(--text-muted)]">Case study</span><button type="button" aria-label="Close project" onClick={() => setActive(null)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"><X className="h-4 w-4" /></button></div><h2 id="project-title" className="mt-8 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{active.title}</h2><p className="mt-3 text-sm text-[var(--text-muted)]">{active.clientOrCompany} · {active.timeframe}</p><div className="mt-8 space-y-8">{[{label:"Challenge",value:active.challenge},{label:"Strategy",value:active.strategy},{label:"Execution",value:active.execution.join(" ")},{label:"Results",value:active.results.join(" · ")}].map((block)=><section key={block.label}><h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">{block.label}</h3><p className="mt-3 text-lg leading-relaxed text-[var(--text-muted)]">{block.value}</p></section>)}</div></motion.aside></motion.div> : null}</AnimatePresence>
    </section>
  );
}

function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="experience" className="border-t border-[var(--border)] bg-[var(--lavender,#f3f0ff)] py-16 sm:py-24">
      <div className={frame}><p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">02 / Experience</p><h2 className="mt-3 text-4xl font-bold tracking-[-0.04em] sm:text-6xl">A practical path.</h2><div className="mt-10 border-t border-[var(--border)]">{portfolioData.experience.map((item,index)=>{const expanded=open===index;return <div key={`${item.company}-${item.period}`} className="border-b border-[var(--border)]"><button type="button" aria-expanded={expanded} onClick={()=>setOpen(expanded?null:index)} className="grid w-full grid-cols-1 gap-2 py-6 text-left sm:grid-cols-[160px_1fr_1fr_20px] sm:items-center"><span className="text-sm text-[var(--text-muted)]">{item.period}</span><span className="text-xl font-bold">{item.role}</span><span className="text-sm text-[var(--text-muted)]">{item.company}</span><ChevronDown className={`h-4 w-4 justify-self-end transition-transform ${expanded?"rotate-180":""}`} /></button>{expanded?<div className="pb-6 text-sm leading-relaxed text-[var(--text-muted)] sm:ml-[160px]">{item.highlights.map(point=><p key={point} className="mt-1">— {point}</p>)}</div>:null}</div>})}</div><p className="mt-7 text-sm text-[var(--text-muted)]"><strong className="text-[var(--text)]">Education</strong> · Diploma in Information Technology, May 2024</p></div>
    </section>
  );
}

function ToolsBand() {
  return (
    <section id="tools" className="bg-[var(--surface)] py-16 sm:py-24"><div className={frame}><p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">03 / Capabilities</p><h2 className="mt-3 max-w-[820px] text-4xl font-bold tracking-[-0.04em] sm:text-6xl">Strategy to execution,<br />without the handoff.</h2><div className="mt-10 grid gap-px overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">{[ ["01","Strategy","Planning, positioning and campaign roadmaps"],["02","Content","Reels, carousels, copy and platform-native stories"],["03","Paid social","Budgeting, targeting and conversion optimization"],["04","Analytics","Reporting, trends and clear next actions"] ].map(([number,title,text])=><div key={title} className="bg-[var(--surface)] p-6"><span className="font-mono text-xs text-[var(--text-muted)]">{number}</span><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{text}</p></div>)}</div></div></section>
  );
}

function Closing() {
  const { openHireModal } = useHireModal();
  return (
    <section id="contact" className="bg-[#17173a] py-16 text-white sm:py-20"><div className={frame}><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">Available for opportunities</p><a href="mailto:gadhvikeyuri@gmail.com" className="mt-5 block break-all text-[clamp(2.25rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.05em] hover:text-[#b4a5ff]">gadhvikeyuri@gmail.com</a><div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={(event)=>openHireModal(event.currentTarget)} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#8f73ff] px-5 text-sm font-semibold text-white">Hire me <ArrowUpRight className="h-4 w-4" /></button><a href="/resume.pdf" download className="inline-flex h-12 items-center rounded-full border border-white/30 px-5 text-sm font-semibold">Download resume</a></div></div></section>
  );
}

function ReferenceFooter() {
  return <footer className="border-t border-white/10 bg-[#17173a] text-white"><div className={`${frame} flex flex-col gap-4 py-7 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between`}><span>© 2026 Keyuri Gadhvi</span><div className="flex gap-5"><a href={portfolioData.profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={portfolioData.profile.socialLinks.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href={portfolioData.profile.socialLinks.behance} target="_blank" rel="noopener noreferrer">Behance</a></div></div></footer>;
}
