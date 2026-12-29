import React, { useState } from 'react';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import {
  EDUCATION_AND_CREDENTIALS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
} from '../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const PDF_URL = `${import.meta.env.BASE_URL}Omar_Faruq_Resume.pdf`;

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'interactive'>('pdf');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Omar Faruq Curriculum Vitae"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface-translucent)] px-5 py-4 backdrop-blur-md sm:px-6">
          <div>
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[var(--emerald)]">
              CURRICULUM VITAE // EUROPASS PDF
            </span>
            <h3 className="text-lg font-bold text-[var(--text)]">{PROFILE.name}</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle */}
            <div className="inline-flex rounded-md border border-[var(--line)] bg-[var(--elevated)] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono-label text-[11px] transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-[var(--surface)] text-[var(--emerald)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <FileText className="h-3 w-3" />
                PDF View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono-label text-[11px] transition-colors ${
                  viewMode === 'interactive'
                    ? 'bg-[var(--surface)] text-[var(--emerald)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                Summary
              </button>
            </div>

            <a
              href={PDF_URL}
              download="Omar_Faruq_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--emerald-btn)] px-3.5 py-1.5 text-xs font-semibold text-[#03140c] transition-colors hover:bg-[#20d9c2]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>

            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--emerald)]/50 hover:text-[var(--emerald)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open PDF
            </a>

            {viewMode === 'interactive' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--line-strong)]"
              >
                <Printer className="h-3.5 w-3.5" />
                Print
              </button>
            )}

            <button
              type="button"
              aria-label="Close resume preview"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--elevated)] text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {viewMode === 'pdf' ? (
          <div className="p-4 sm:p-5">
            <iframe
              src={PDF_URL}
              title="Omar Faruq Resume PDF"
              className="h-[74vh] w-full rounded-xl border border-[var(--line)] bg-white"
            />
          </div>
        ) : (
          <div className="space-y-6 p-6 text-sm text-[var(--text)] sm:p-8">
            <div className="border-b border-[var(--line)] pb-5">
              <h2 className="text-2xl font-bold text-[var(--text)]">{PROFILE.name}</h2>
              <p className="mt-0.5 text-sm font-medium text-[var(--emerald)]">
                {PROFILE.title}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--text-secondary)]">
                <span>Nationality: Bangladeshi</span>
                <span>DOB: 15/03/1994</span>
                <span>Email: {PROFILE.email}</span>
                <span>Phone / WhatsApp: {PROFILE.phone}</span>
                <span>Home: {PROFILE.homeAddress}</span>
                <span>LinkedIn: {PROFILE.linkedinHandle}</span>
              </div>
            </div>

            <div>
              <h4 className="font-mono-label text-xs font-semibold uppercase tracking-widest text-[var(--emerald)]">
                About Me
              </h4>
              <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{PROFILE.bio}</p>
            </div>

            <div>
              <h4 className="font-mono-label mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--emerald)]">
                Work Experience
              </h4>
              <div className="space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-lg border border-[var(--line)] bg-[var(--code-bg)] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-semibold text-[var(--text)]">
                        {exp.role} — {exp.company} ({exp.location})
                      </div>
                      <span className="font-mono-label text-xs text-[var(--teal)]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono-label mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--emerald)]">
                Projects ({PROJECTS.length})
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-lg border border-[var(--line)] bg-[var(--code-bg)] p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--text)]">
                        {proj.title}
                      </span>
                      <span className="font-mono-label text-[10px] text-[var(--emerald)]">
                        {proj.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{proj.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono-label mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--emerald)]">
                Education, Certifications &amp; Languages
              </h4>
              <div className="space-y-2.5">
                {EDUCATION_AND_CREDENTIALS.map((edu) => (
                  <div
                    key={edu.title}
                    className="rounded-lg border border-[var(--line)] bg-[var(--code-bg)] p-3.5"
                  >
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text)]">
                        {edu.title} · {edu.institution}
                      </span>
                      <span className="font-mono-label text-[11px] text-[var(--teal)]">
                        {edu.period}
                      </span>
                    </div>
                    {edu.grade && (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{edu.grade}</p>
                    )}
                  </div>
                ))}
                <div className="rounded-lg border border-[var(--line)] bg-[var(--code-bg)] p-3.5">
                  <span className="text-xs font-semibold text-[var(--text)]">Languages: </span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    Bengali (Mother Tongue) · English (B2 Listening, Reading, Writing, Spoken)
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
