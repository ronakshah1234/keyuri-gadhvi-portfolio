"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, Download, Loader2, Mail, X } from "lucide-react";
import { track } from "@vercel/analytics/react";
import { useHireModal } from "./HireModalProvider";

const hiringOptions = ["Social Media Manager", "Digital Marketing Executive", "Content Strategist", "Freelance project", "Other"];

export function HireModal() {
  const { isOpen, closeHireModal } = useHireModal();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState(hiringOptions[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setFullName("");
    setEmail("");
    setCompany("");
    setRole(hiringOptions[0]);
    setMessage("");
    setWebsite("");
    setErrors({});
    setStatus("idle");
    setErrorText("");

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeHireModal();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLInputElement>("input[name='fullName']")?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeHireModal]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters.";
    if (message.trim().length > 500) nextErrors.message = "Message must be 500 characters or fewer.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`Hiring inquiry: ${role} — ${fullName}`);
    const body = encodeURIComponent(`Full name: ${fullName}\nWork email: ${email}\nCompany: ${company || "Not provided"}\nHiring for: ${role}\n\n${message}`);
    return `mailto:gadhvikeyuri@gmail.com?subject=${subject}&body=${body}`;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const last = Number(sessionStorage.getItem("hire-last-submission") || "0");
    const remaining = 30000 - (Date.now() - last);
    if (last && remaining > 0) {
      setErrorText(`Please wait ${Math.ceil(remaining / 1000)} seconds before sending another inquiry.`);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorText("");
    try {
      const response = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, company, role, message, website }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't send your inquiry.");
      sessionStorage.setItem("hire-last-submission", String(Date.now()));
      track("hire_submission_success", { role });
      setStatus("success");
    } catch (error) {
      setErrorText(error instanceof Error ? error.message : "We couldn't send your inquiry.");
      setStatus("error");
      track("hire_submission_error");
    }
  };

  const backdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) closeHireModal();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div initial={prefersReducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={backdropClick} className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm md:items-center md:p-6">
          <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="hire-modal-title" initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }} className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl md:max-w-2xl md:rounded-3xl" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" onClick={closeHireModal} aria-label="Close hiring inquiry" className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]"><X className="h-4 w-4" /></button>
            <div className="border-b border-[var(--border)] px-5 pb-5 pt-6 pr-16 sm:px-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Hiring inquiry</p>
              <h2 id="hire-modal-title" className="mt-2 text-2xl font-extrabold text-[var(--text)] sm:text-3xl">Let&apos;s work together</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="mailto:gadhvikeyuri@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--text)]"><Mail className="h-3.5 w-3.5" /> Email directly</a>
                <a href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/YOUR-CALENDLY-HANDLE/30min"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--text)]"><Calendar className="h-3.5 w-3.5" /> Book a call</a>
              </div>
            </div>

            {status === "success" ? (
              <div className="px-5 py-10 text-center sm:px-7">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"><Mail className="h-5 w-5" /></div>
                <h3 className="mt-5 text-2xl font-extrabold text-[var(--text)]">Thanks, I&apos;ll reply within 24 hours</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">Your inquiry has been sent successfully.</p>
                <div className="mt-6 flex justify-center gap-3"><button type="button" onClick={closeHireModal} className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-semibold">Close</button><a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)]"><Download className="h-4 w-4" /> Download resume</a></div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="px-5 py-6 sm:px-7">
                <input name="website" type="text" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" name="fullName" error={errors.fullName} required><input id="fullName" name="fullName" value={fullName} onChange={(event) => setFullName(event.target.value)} className="field" /></Field>
                  <Field label="Work email" name="email" error={errors.email} required><input id="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="field" /></Field>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Company name" name="company"><input id="company" name="company" value={company} onChange={(event) => setCompany(event.target.value)} className="field" /></Field>
                  <Field label="What are you hiring for?" name="role"><select id="role" name="role" value={role} onChange={(event) => setRole(event.target.value)} className="field">{hiringOptions.map((option) => <option key={option}>{option}</option>)}</select></Field>
                </div>
                <div className="mt-4"><div className="flex justify-between"><label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Message *</label><span className="font-mono text-xs text-[var(--text-muted)]">{message.length}/500</span></div><textarea id="message" name="message" rows={5} value={message} onChange={(event) => setMessage(event.target.value)} className="field mt-1.5 resize-none" />{errors.message ? <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p> : null}</div>
                {status === "error" ? <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"><p>{errorText}</p><a href={mailtoHref()} className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"><Mail className="h-3.5 w-3.5" /> Email me directly</a></div> : null}
                <button type="submit" disabled={status === "submitting"} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text)] px-5 py-3 text-sm font-semibold text-[var(--bg)] disabled:opacity-60 sm:w-auto">{status === "submitting" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : "Send inquiry"}</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Field({ label, name, error, required, children }: { label: string; name: string; error?: string; required?: boolean; children: ReactNode }) {
  return <div><label htmlFor={name} className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">{label}{required ? <span className="text-[var(--accent)]"> *</span> : null}</label><div className="mt-1.5">{children}</div>{error ? <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p> : null}</div>;
}
