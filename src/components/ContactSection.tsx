"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

export function ContactSection() {
  const { profile } = portfolioData;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "mailto" | "error"
  >("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!profile.formspreeId) {
      const mailtoSubject = encodeURIComponent(
        subject.trim() || `Portfolio inquiry from ${name.trim() || "Visitor"}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(
        `https://formspree.io/f/${profile.formspreeId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="bg-[var(--surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Let&apos;s Work Together
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
              Need social growth and consistent brand content?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              Reach out for full-time Digital Marketing or Social Media Manager
              roles, or focused paid and organic campaign projects.
            </p>

            <div className="mt-7 space-y-3.5 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 font-semibold text-[var(--text)] hover:text-[var(--accent)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{profile.phone}</span>
              </a>

              <p className="flex items-center gap-2.5 text-[var(--text-muted)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.resume.url}
                download
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--text)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profile.resume.label}</span>
              </a>
            </div>

          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Shah"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Role or Campaign Focus
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Social Media Manager role / Paid campaign"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, timeline, or open role details..."
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === "submitting"
                      ? "Sending..."
                      : profile.formspreeId
                        ? "Send Message"
                        : "Send via Email App"}
                  </span>
                </button>

                <span className="text-xs text-[var(--text-muted)]">
                  {profile.formspreeId
                    ? "Powered by Formspree"
                    : "Opens your email client (or add Formspree ID in .env)"}
                </span>
              </div>

              {status === "success" ? (
                <p
                  role="status"
                  className="mt-4 rounded-xl bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                >
                  Message sent! Keyuri will get back to you shortly.
                </p>
              ) : null}

              {status === "mailto" ? (
                <p
                  role="status"
                  className="mt-4 rounded-xl bg-[var(--surface-muted)] px-4 py-2.5 text-sm text-[var(--text)]"
                >
                  Email draft opened for{" "}
                  <span className="font-semibold">{profile.email}</span>.
                </p>
              ) : null}

              {status === "error" ? (
                <p
                  role="alert"
                  className="mt-4 rounded-xl bg-red-500/10 px-4 py-2.5 text-sm text-red-700 dark:text-red-300"
                >
                  Something went wrong submitting the form. Please email{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>{" "}
                  directly.
                </p>
              ) : null}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
