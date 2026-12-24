import React from 'react';
import { ExternalLink } from 'lucide-react';
import { EXPERIENCES } from '../data/resume';
import { GlowCard } from './GlowCard';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[var(--emerald)]">
            EXPERIENCE
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Architectural timeline
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Six-plus years across FinTech payment gateways, civic portals, garments manufacturing ERPs, and NBR VAT platforms.
          </p>
        </div>

        {/* Vertical Left-Aligned Timeline */}
        <div className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[var(--emerald)] via-[var(--line)] to-transparent sm:left-[11px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Timeline Node Dot */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-7 top-6 flex h-4 w-4 items-center justify-center rounded-full sm:-left-10 sm:h-6 sm:w-6 ${
                    exp.isCurrent
                      ? 'bg-[var(--obsidian)] ring-2 ring-[var(--emerald)] shadow-[0_0_16px_rgba(0,232,121,0.55)]'
                      : 'border border-[var(--line-strong)] bg-[var(--obsidian)]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      exp.isCurrent ? 'bg-[var(--emerald)]' : 'bg-[var(--line-strong)]'
                    }`}
                  />
                </div>

                <GlowCard className="rounded-xl p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`font-mono-label text-xs font-medium tracking-wider ${
                            exp.isCurrent ? 'text-[var(--emerald)]' : 'text-[var(--teal)]'
                          }`}
                        >
                          {exp.period}
                        </span>
                        {exp.isCurrent && (
                          <span className="rounded border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] px-2 py-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[var(--emerald)]">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-xl font-bold text-[var(--text)]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                        {exp.company} · {exp.location}
                      </p>
                    </div>

                    {exp.website && (
                      <a
                        href={`https://${exp.website.replace(/^https?:\/\//, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--elevated)] px-3 py-1.5 font-mono-label text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                      >
                        {exp.website}
                        <ExternalLink className="h-3 w-3 text-[var(--emerald)]" />
                      </a>
                    )}
                  </div>

                  {/* Architectural Bullet Highlights */}
                  <ul className="mt-4 space-y-2.5 border-t border-[var(--line)]/70 pt-4">
                    {exp.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--emerald)]/80" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--line)] bg-[var(--elevated)] px-2.5 py-1 font-mono-label text-[11px] text-[var(--text)]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
