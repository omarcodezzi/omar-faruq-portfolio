import React, { useState } from 'react';
import { ORBIT_TECHS, SKILL_CATEGORIES } from '../data/resume';
import { GlowCard } from './GlowCard';

export const ExpertiseSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const activeTech = ORBIT_TECHS[selectedIdx];

  return (
    <section
      id="expertise"
      className="relative z-10 border-y border-[var(--line)] bg-[var(--surface-band)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[var(--emerald)]">
            EXPERTISE
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Built with tools I actually ship in
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Hover or click any node in the stack orbit to inspect production tools across .NET, Angular, and SQL ecosystems.
          </p>
        </div>

        {/* Interactive 3D Tilted Orbit Graphic */}
        <div className="mb-16 flex flex-col items-center">
          <div className="relative flex h-[320px] w-full max-w-[660px] items-center justify-center sm:h-[360px]">
            <div
              aria-hidden="true"
              className="absolute h-56 w-56 rounded-full blur-[90px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(0, 232, 121, 0.2), rgba(32, 217, 194, 0.1) 60%, transparent)',
              }}
            />

            {/* Dashed Tilted Elliptical Orbit Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[210px] w-[310px] rounded-[100%] border border-dashed border-[var(--line-strong)] sm:h-[235px] sm:w-[540px]"
              style={{ transform: 'rotate(-8deg)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[145px] w-[220px] rounded-[100%] border border-[var(--line)]/70 sm:h-[165px] sm:w-[390px]"
              style={{ transform: 'rotate(-8deg)' }}
            />

            {/* Central Developer Avatar Holding Laptop */}
            <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_0_40px_rgba(0,232,121,0.14)] sm:h-32 sm:w-32">
              <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
                <circle cx="60" cy="34" r="14" fill="#d9e4de" />
                <path
                  d="M46 31 C47 20, 73 20, 74 31 C70 25, 50 25, 46 31 Z"
                  fill="#111c17"
                />
                <path
                  d="M35 76 C36 56, 48 50, 60 50 C72 50, 84 56, 85 76 Z"
                  fill="#14231c"
                  stroke="#34483e"
                  strokeWidth="1.5"
                />
                <path
                  d="M32 68 L88 68 L82 94 L38 94 Z"
                  fill="#060e0b"
                  stroke="#00e879"
                  strokeWidth="1.6"
                />
                <circle cx="60" cy="81" r="3" fill="#00e879" />
                <rect x="26" y="94" width="68" height="5" rx="2.5" fill="#25342d" />
              </svg>
              <span className="font-mono-label -mt-1 text-[9px] tracking-widest text-[var(--emerald)]">
                FULL-STACK
              </span>
            </div>

            {/* 18 Orbiting Tech Nodes */}
            {ORBIT_TECHS.map((tech, idx) => {
              const angle = (idx / ORBIT_TECHS.length) * Math.PI * 2 - Math.PI / 2;
              const rx = 46;
              const ry = 38;
              const tilt = -0.14;
              const xRaw = Math.cos(angle) * rx;
              const yRaw = Math.sin(angle) * ry;
              const x = 50 + (xRaw * Math.cos(tilt) - yRaw * Math.sin(tilt));
              const y = 50 + (xRaw * Math.sin(tilt) + yRaw * Math.cos(tilt));
              const isSelected = idx === selectedIdx;

              return (
                <button
                  key={tech.name}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onFocus={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                  title={`${tech.name} (${tech.category})`}
                  style={{
                    left: `${x.toFixed(2)}%`,
                    top: `${y.toFixed(2)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute z-20 flex h-9 w-9 items-center justify-center rounded-lg border font-mono-label text-[10px] font-bold transition-all duration-200 sm:h-10 sm:w-10 sm:text-xs ${
                    isSelected
                      ? 'scale-115 border-[var(--emerald)] bg-[var(--elevated)] text-[var(--emerald)] shadow-[0_0_20px_rgba(0,232,121,0.35)]'
                      : 'border-[var(--line)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--emerald)]'
                  }`}
                >
                  <span
                    className="mr-0.5 inline-block h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: tech.color }}
                  />
                  {tech.short}
                </button>
              );
            })}
          </div>

          {/* Active Orbit Tooltip Card */}
          <div className="mt-2 inline-flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 shadow-lg">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: activeTech.color }}
            />
            <span className="text-sm font-semibold text-[var(--text)]">
              {activeTech.name}
            </span>
            <span className="text-[var(--line-strong)]">/</span>
            <span className="font-mono-label text-[11px] tracking-widest text-[var(--emerald)]">
              {activeTech.category}
            </span>
          </div>
        </div>

        {/* Categorized Skill Grids (01 - 04) */}
        <div className="space-y-10">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.number}>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono-label text-xs font-bold text-[var(--emerald)]">
                  {group.number}
                </span>
                <h3 className="font-mono-label text-xs font-semibold tracking-[0.16em] text-[var(--text-secondary)]">
                  {group.title}
                </h3>
                <div className="h-px flex-1 bg-[var(--line)]" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {group.items.map((skill) => (
                  <GlowCard
                    key={skill.name}
                    className="flex items-center gap-3 rounded-lg px-3.5 py-3"
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--elevated)] font-mono-label text-[11px] font-bold"
                      style={{ color: skill.color }}
                    >
                      {skill.short}
                    </span>
                    <span className="truncate text-xs font-medium text-[var(--text)] sm:text-sm">
                      {skill.name}
                    </span>
                  </GlowCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
