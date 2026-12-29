import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resume';
import { GlowCard } from './GlowCard';

interface ContactAndFooterSectionProps {
  onOpenResume: () => void;
}

export const ContactAndFooterSection: React.FC<ContactAndFooterSectionProps> = ({
  onOpenResume,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [opportunityType, setOpportunityType] = useState('Full-time role');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState('');
  const [locationTz, setLocationTz] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `[${opportunityType}] Portfolio Enquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Opportunity Type: ${opportunityType}`,
        company.trim() ? `Company: ${company.trim()}` : null,
        locationTz.trim() ? `Location / Time zone: ${locationTz.trim()}` : null,
        phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
        '',
        'Message:',
        message.trim(),
      ]
        .filter(Boolean)
        .join('\n')
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      {/* Contact Section (#contact) */}
      <section id="contact" className="relative z-10 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <GlowCard className="rounded-2xl p-6 sm:p-10">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[var(--emerald)]">
                  HIRE ME
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  Let&apos;s build something
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  Looking for a senior .NET &amp; Angular engineer for enterprise architecture, payment gateways, or ERP modernization? Reach out directly or send an enquiry below.
                </p>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--elevated)] px-3.5 py-1.5">
                <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[var(--emerald)]" />
                <span className="font-mono-label text-[11px] text-[var(--text-secondary)]">
                  {PROFILE.contactStatus}
                </span>
              </div>
            </div>

            {/* Direct Contact Rows */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--code-bg)] p-3.5 transition-colors hover:border-[var(--line-strong)]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Email
                    </div>
                    <div className="truncate text-sm font-medium text-[var(--text)]">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--elevated)] px-2.5 py-1.5 font-mono-label text-[11px] text-[var(--text-secondary)] hover:border-[var(--emerald)]/50 hover:text-[var(--emerald)]"
                >
                  <Copy className="h-3 w-3" />
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--code-bg)] p-3.5 transition-colors hover:border-[var(--line-strong)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    WhatsApp / Phone
                  </div>
                  <div className="truncate text-sm font-medium text-[var(--text)]">
                    {PROFILE.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--code-bg)] p-3.5 transition-colors hover:border-[var(--line-strong)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                  <Linkedin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    LinkedIn
                  </div>
                  <div className="truncate text-sm font-medium text-[var(--text)]">
                    {PROFILE.linkedinHandle}
                  </div>
                </div>
              </a>
            </div>

            {/* Enquiry Form */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 border-t border-[var(--line)] pt-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-opportunity"
                  className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                >
                  Opportunity type
                </label>
                <select
                  id="contact-opportunity"
                  value={opportunityType}
                  onChange={(e) => setOpportunityType(e.target.value)}
                  className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--emerald)]"
                >
                  <option value="Full-time role">Full-time role</option>
                  <option value="Part-time role">Part-time role</option>
                  <option value="Freelance project">Freelance project</option>
                  <option value="Contract work">Contract work</option>
                  <option value="Enterprise ERP / FinTech consulting">
                    Enterprise ERP / FinTech consulting
                  </option>
                  <option value="Technical collaboration">
                    Technical collaboration
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                >
                  What are you working on?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="The role or project, what you need from me, and anything I should know."
                  className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--emerald)]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                  >
                    Company or organisation{' '}
                    <span className="text-[var(--text-secondary)]">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-location"
                    className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                  >
                    Location or time zone{' '}
                    <span className="text-[var(--text-secondary)]">(optional)</span>
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    value={locationTz}
                    onChange={(e) => setLocationTz(e.target.value)}
                    placeholder="Dhaka, BST / Remote"
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                >
                  Phone or WhatsApp{' '}
                  <span className="text-[var(--text-secondary)]">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1821-521015"
                  className="w-full rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--emerald)]"
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] px-4 py-3 text-xs text-[var(--text)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--emerald)]" />
                  <span>
                    Email draft prepared for{' '}
                    <strong className="text-[var(--emerald)]">{PROFILE.email}</strong>.
                    You can also message directly on WhatsApp ({PROFILE.whatsappDisplay}).
                  </span>
                </div>
              )}

              <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <p className="text-xs text-[var(--text-secondary)]">
                  Your details open directly in your mail client. Nothing is published or stored here.
                </p>

                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--emerald-btn)] px-5 py-2.5 text-sm font-semibold text-[#03140c] transition-all hover:bg-[#20d9c2] hover:shadow-[0_0_24px_rgba(0,232,121,0.35)]"
                >
                  Send enquiry
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </GlowCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="no-print relative z-10 overflow-hidden border-t border-[var(--line)] bg-[var(--obsidian)]/95 pt-12 transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* 4-Column Link Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h4 className="mb-3 text-xs font-semibold text-[var(--text)]">Pages</h4>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <a href="#experience" className="hover:text-[var(--emerald)]">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#expertise" className="hover:text-[var(--emerald)]">
                    Expertise
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-[var(--emerald)]">
                    Projects
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold text-[var(--text)]">Socials</h4>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--emerald)]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--emerald)]"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--emerald)]">
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold text-[var(--text)]">Resources</h4>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="hover:text-[var(--emerald)]"
                  >
                    View Resume (CV)
                  </button>
                </li>
                <li>
                  <a
                    href={`${import.meta.env.BASE_URL}Omar_Faruq_Resume.pdf`}
                    download="Omar_Faruq_Resume.pdf"
                    className="hover:text-[var(--emerald)]"
                  >
                    Download Resume (PDF)
                  </a>
                </li>
                <li>
                  <a href="#competencies" className="hover:text-[var(--emerald)]">
                    Architectural Pillars
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold text-[var(--text)]">Connect</h4>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <a href="#contact" className="hover:text-[var(--emerald)]">
                    Contact Me
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[var(--emerald)]">
                    Hire Me
                  </a>
                </li>
                <li>
                  <span className="text-[var(--text-secondary)]/85">{PROFILE.location}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Oversized Low-Contrast Bottom Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-12 select-none overflow-hidden text-center"
          >
            <div
              className="font-mono-label whitespace-nowrap text-[14vw] font-bold leading-none tracking-[0.12em] sm:text-[120px]"
              style={{ color: 'var(--watermark)' }}
            >
              OMAR FARUQ
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[var(--line)]/70 py-5 text-center">
            <p className="text-xs text-[var(--text-secondary)]">
              © copyright {PROFILE.name} 2026. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
