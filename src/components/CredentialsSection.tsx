import React from 'react';
import { Award, ExternalLink, GraduationCap, Languages } from 'lucide-react';
import { EDUCATION_AND_CREDENTIALS, PROFILE } from '../data/resume';
import { GlowCard } from './GlowCard';

export const CredentialsSection: React.FC = () => {
  return (
    <section
      id="credentials"
      className="relative z-10 border-t border-[#25342d] bg-[#0b1411]/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#00e879]">
            EDUCATION &amp; CREDENTIALS
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#f2f7f3] sm:text-4xl">
            Academic &amp; certified foundation
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#929f98] sm:text-base">
            Computer Science &amp; Engineering degree, government-backed SEIP .NET intensive certification, and language proficiency.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {EDUCATION_AND_CREDENTIALS.map((item, idx) => {
            const isCert = item.badge.includes('CERTIFICATION');
            return (
              <GlowCard
                key={item.title}
                className={`rounded-xl p-6 ${
                  idx === 2 ? 'lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00e879]">
                    {item.badge}
                  </span>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#25342d] bg-[#111c17] text-[#00e879]">
                    {isCert ? (
                      <Award className="h-4 w-4" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#f2f7f3] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#20d9c2]">
                  {item.institution} · {item.location}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-3 font-mono-label text-xs text-[#929f98]">
                  <span>{item.period}</span>
                  {item.grade && (
                    <>
                      <span className="text-[#34483e]">·</span>
                      <span className="text-[#f2f7f3]/90">{item.grade}</span>
                    </>
                  )}
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-[#25342d]/70 pt-3.5 text-xs leading-relaxed text-[#929f98] sm:text-sm">
                  {item.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#20d9c2]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono-label text-xs text-[#929f98] hover:text-[#00e879]"
                  >
                    {item.website}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </GlowCard>
            );
          })}

          {/* Language Skills Card */}
          <GlowCard className="flex flex-col justify-between rounded-xl p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00e879]">
                  COMMUNICATION · LANGUAGE SKILLS
                </span>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#25342d] bg-[#111c17] text-[#00e879]">
                  <Languages className="h-4 w-4" />
                </div>
              </div>

              <h3 className="mt-3 text-lg font-bold text-[#f2f7f3] sm:text-xl">
                Bilingual Engineering Communication
              </h3>
              <p className="mt-1 text-sm text-[#929f98]">
                Experienced collaborating with product teams, corporate finance officers, and remote stakeholders.
              </p>

              <div className="mt-5 space-y-3">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-lg border border-[#25342d] bg-[#111c17]/75 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#f2f7f3]">
                        {lang.name}
                      </span>
                      <span className="rounded border border-[#00e879]/40 bg-[#00e879]/10 px-2 py-0.5 font-mono-label text-[10px] text-[#00e879]">
                        {lang.name === 'Bengali' ? 'NATIVE' : 'B2 CEFR'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#929f98]">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};
