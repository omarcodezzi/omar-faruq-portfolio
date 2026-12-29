import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, STATS } from '../data/resume';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [showSplash, setShowSplash] = useState(true);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const current = PROFILE.typewriterPhrases[phraseIdx];
    const speed = deleting ? 32 : 58;

    const timeout = window.setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === current) {
          window.setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, Math.max(0, displayed.length - 1));
        setDisplayed(next);
        if (next === '') {
          setDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % PROFILE.typewriterPhrases.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [displayed, deleting, phraseIdx]);

  return (
    <>
      {/* Intro Splash Overlay */}
      {showSplash && (
        <div
          aria-hidden="true"
          className="animate-hero-overlay fixed inset-0 z-50 flex items-center justify-center bg-[var(--obsidian)]"
        >
          <div className="animate-hero-greeting text-center">
            <p className="font-mono-label mb-2 text-xs tracking-[0.3em] text-[var(--emerald)]">
              SYSTEM // INIT
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
              Hi, I&apos;m <span className="text-[var(--emerald)]">Omar.</span>
            </h2>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="top"
        className="relative z-10 flex min-h-svh flex-col justify-between pt-24"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <div
                className="animate-hero-reveal mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface-translucent)] px-3.5 py-1.5"
                style={{ animationDelay: '0.25s' }}
              >
                <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[var(--emerald)]" />
                <span className="font-mono-label text-[11px] font-medium tracking-[0.16em] text-[var(--text-secondary)]">
                  {PROFILE.statusText}
                </span>
              </div>

              <h1
                className="animate-hero-reveal text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
                style={{ animationDelay: '0.35s' }}
              >
                {PROFILE.title}
              </h1>

              {/* Typewriter line */}
              <div
                className="animate-hero-reveal mt-5 flex flex-wrap items-center gap-2 text-base sm:text-lg"
                style={{ animationDelay: '0.45s' }}
              >
                <span className="font-mono-label text-[var(--text-secondary)]">I build</span>
                <span className="font-mono-label font-medium text-[var(--emerald)]">
                  {displayed}
                  <span className="animate-caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-[var(--emerald)]" />
                </span>
              </div>

              <p
                className="animate-hero-reveal mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]"
                style={{ animationDelay: '0.55s' }}
              >
                {PROFILE.bio}
              </p>

              {/* CTA Buttons */}
              <div
                className="animate-hero-reveal mt-8 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: '0.65s' }}
              >
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--emerald-btn)] px-5 py-2.5 text-sm font-semibold text-[#03140c] transition-all hover:bg-[#20d9c2] hover:shadow-[0_0_24px_rgba(0,232,121,0.35)]"
                >
                  Hire Me
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--elevated)]"
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4 text-[var(--emerald)]" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--emerald)]/50 hover:bg-[var(--elevated)]"
                >
                  Resume
                  <Download className="h-4 w-4 text-[var(--teal)]" />
                </button>
              </div>
            </div>

            {/* Right Column — Portrait & Glowing Vertical Light Bars */}
            <div
              className="animate-hero-materialize relative flex items-center justify-center lg:col-span-5"
              style={{ animationDelay: '0.45s' }}
            >
              <div className="relative flex h-[360px] w-full max-w-[360px] items-end justify-center sm:h-[420px]">
                {/* Vertical lime-to-emerald glowing light bars behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 bottom-6 top-6 flex items-stretch justify-center gap-3 opacity-85"
                >
                  <div
                    className="w-7 rounded-full blur-[1px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(184,255,69,0.08) 0%, rgba(184,255,69,0.45) 45%, rgba(0,232,121,0.14) 100%)',
                    }}
                  />
                  <div
                    className="w-14 rounded-full blur-[2px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(184,255,69,0.14) 0%, rgba(0,232,121,0.72) 48%, rgba(32,217,194,0.18) 100%)',
                    }}
                  />
                  <div
                    className="w-10 rounded-full blur-[1px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(32,217,194,0.1) 0%, rgba(0,232,121,0.58) 50%, rgba(184,255,69,0.12) 100%)',
                    }}
                  />
                  <div
                    className="w-6 rounded-full blur-[1px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,232,121,0.06) 0%, rgba(32,217,194,0.4) 55%, transparent 100%)',
                    }}
                  />
                </div>

                {/* Soft radial halo */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(0, 232, 121, 0.22), transparent 65%)',
                  }}
                />

                {/* Portrait frame */}
                <div className="relative z-10 flex h-[320px] w-[270px] items-end justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[#132924]/92 shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:h-[370px] sm:w-[300px]">
                  {!imgFailed ? (
                    <img
                      src={`${import.meta.env.BASE_URL}portrait.jpg`}
                      alt={`Portrait of ${PROFILE.name}`}
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top grayscale contrast-125"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-between p-6">
                      <div className="flex w-full items-center justify-between font-mono-label text-[10px] text-[#8af0dc]/80">
                        <span>ID // OMAR_FARUQ</span>
                        <span className="text-[#00e879]">● VERIFIED</span>
                      </div>

                      <svg
                        viewBox="0 0 220 240"
                        className="h-56 w-56 drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
                        aria-label={`Portrait illustration of ${PROFILE.name}`}
                      >
                        <defs>
                          <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1b2a23" />
                            <stop offset="100%" stopColor="#070e0b" />
                          </linearGradient>
                          <linearGradient id="faceGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#e5ede9" />
                            <stop offset="100%" stopColor="#9aa8a1" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="110"
                          cy="95"
                          r="74"
                          fill="none"
                          stroke="#00e879"
                          strokeOpacity="0.32"
                          strokeDasharray="4 6"
                        />
                        <path
                          d="M28 238 C32 178, 66 158, 110 158 C154 158, 188 178, 192 238 Z"
                          fill="url(#suitGrad)"
                          stroke="#34483e"
                          strokeWidth="1.5"
                        />
                        <path d="M92 158 L110 198 L128 158 Z" fill="#f2f7f3" opacity="0.9" />
                        <path d="M106 168 L114 168 L116 205 L110 218 L104 205 Z" fill="#00e879" opacity="0.85" />
                        <rect x="96" y="130" width="28" height="34" rx="10" fill="#b4c2bb" />
                        <ellipse cx="110" cy="96" rx="37" ry="45" fill="url(#faceGrad)" />
                        <path
                          d="M73 90 C72 56, 94 42, 114 44 C138 45, 149 62, 147 90 C142 74, 130 66, 110 66 C90 66, 78 75, 73 90 Z"
                          fill="#111c17"
                        />
                        <path
                          d="M76 102 C78 128, 92 141, 110 141 C128 141, 142 128, 144 102 C139 116, 128 125, 110 125 C92 125, 81 116, 76 102 Z"
                          fill="#1b2621"
                          opacity="0.85"
                        />
                        <text
                          x="110"
                          y="228"
                          textAnchor="middle"
                          fill="#929f98"
                          fontSize="9"
                          fontFamily="IBM Plex Mono, monospace"
                          letterSpacing="2"
                        >
                          .NET · ANGULAR · SQL
                        </text>
                      </svg>

                      <div className="w-full border-t border-[#25342d] pt-2 text-center font-mono-label text-[10px] tracking-widest text-[#929f98]">
                        6+ YRS · ENTERPRISE SYSTEMS
                      </div>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0c1b18] to-transparent"
                  />
                </div>

                {/* Diagonal green brush-stroke signature badge */}
                <div className="absolute -bottom-2 z-20 -rotate-2 rounded-md border border-[var(--emerald)]/50 bg-[var(--surface)]/95 px-5 py-2 shadow-[0_10px_30px_rgba(0,232,121,0.18)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-2 -top-0.5 h-[2px] bg-gradient-to-r from-[#b8ff45] via-[#00e879] to-[#20d9c2]"
                  />
                  <p className="text-sm font-bold tracking-wide text-[var(--text)]">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono-label text-[10px] tracking-wider text-[var(--emerald)]">
                    {PROFILE.signatureRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Stats / Metrics Strip */}
        <div className="relative z-10 border-y border-[var(--line)] bg-[var(--surface-strip)] backdrop-blur-sm">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[var(--line)] sm:grid-cols-4 sm:divide-y-0">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-5 py-6 sm:px-7">
                <div className="text-3xl font-bold tracking-tight text-[var(--emerald)] sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
