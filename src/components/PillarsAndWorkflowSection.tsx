import React from 'react';
import {
  ArrowUpRight,
  Check,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { TERMINAL_COMMANDS, WORKFLOW_PRINCIPLES } from '../data/resume';
import { GlowCard } from './GlowCard';

export const PillarsAndWorkflowSection: React.FC = () => {
  const workflowIcons = [Layers, Database, ShieldCheck];

  return (
    <>
      {/* Architectural Pillars (#competencies) */}
      <section
        id="competencies"
        className="relative z-10 border-y border-[var(--line)] bg-[var(--surface-band)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Centered Header */}
          <div className="mb-12 text-center">
            <span className="font-mono-label inline-flex rounded-full border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--emerald)]">
              ARCHITECTURAL PILLARS
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Three Pillars
            </h2>
            <p className="font-mono-label mx-auto mt-2 max-w-xl text-xs text-[var(--text-secondary)] sm:text-sm">
              How I design enterprise .NET backends, high-throughput SQL engines, and real-time Angular portals.
            </p>
          </div>

          {/* Asymmetric 2-Column Bento Grid */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Left Full-Height Card (01 //) */}
            <GlowCard className="flex flex-col justify-between rounded-xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                    <Server className="h-5 w-5" />
                  </div>
                  <span className="font-mono-label text-xs tracking-widest text-[var(--text-secondary)]">
                    01 //
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[var(--text)]">
                  Enterprise .NET &amp; Clean Architecture
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Structuring ASP.NET Core (.NET 7/9/10) Web APIs with Clean Architecture, CQRS/MediatR pipelines, Repository Pattern, and ASP.NET Identity + JWT security so mission-critical FinTech and ERP platforms scale reliably.
                </p>

                {/* Embedded Code Block */}
                <div className="mt-6 overflow-hidden rounded-lg border border-[#2b4a41] bg-[#0f211d]">
                  <div className="flex items-center justify-between border-b border-[#2b4a41] bg-[#16302a] px-3.5 py-2">
                    <span className="font-mono-label text-[11px] text-[#b4c7be]">
                      &gt;_ cqrs_pipeline.config.cs
                    </span>
                    <span className="font-mono-label text-[10px] text-[#14f18c]">
                      .NET 10
                    </span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono-label text-xs leading-relaxed text-[#f2f7f3]">
                    <code>
                      <span className="mr-3 select-none text-[#34483e]">01</span>
                      <span className="text-[#20d9c2]">services</span>.
                      <span className="text-[#00e879]">AddMediatR</span>(cfg =&gt; cfg.
                      <span className="text-[#b8ff45]">RegisterHandlers</span>());
                      {'\n'}
                      <span className="mr-3 select-none text-[#34483e]">02</span>
                      <span className="text-[#20d9c2]">services</span>.
                      <span className="text-[#00e879]">AddHybridOrm</span>(
                      <span className="text-[#8af0dc]">efCore + dapper</span>);
                      {'\n'}
                      <span className="mr-3 select-none text-[#34483e]">03</span>
                      <span className="text-[#20d9c2]">app</span>.
                      <span className="text-[#00e879]">UseJwtRbacAndSignalR</span>();
                    </code>
                  </pre>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--line)]/80 pt-4 font-mono-label text-xs">
                <span className="inline-flex items-center gap-1 text-[var(--text)]">
                  Core Differentiator
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--emerald)]" />
                </span>
                <span className="text-[var(--emerald)]">[ACTIVE]</span>
              </div>
            </GlowCard>

            {/* Right Stack: 02 // & 03 // */}
            <div className="flex flex-col gap-5">
              {/* 02 // */}
              <GlowCard className="flex flex-1 flex-col justify-between rounded-xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                      <Database className="h-5 w-5" />
                    </div>
                    <span className="font-mono-label text-xs tracking-widest text-[var(--text-secondary)]">
                      02 //
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[var(--text)]">
                    High-Throughput SQL &amp; Batch Optimization
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Query execution plan tuning, composite indexing, stored procedures, triggers, and automated DB schedulers across SQL Server and MySQL—proven by reducing Beacon ERP attendance batch processing from 2 hours to 2 minutes.
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--line)]/80 pt-3.5 font-mono-label text-xs">
                  <span className="text-[var(--text-secondary)]">MODULE_02</span>
                  <span className="text-[var(--emerald)]">[ACTIVE]</span>
                </div>
              </GlowCard>

              {/* 03 // */}
              <GlowCard className="flex flex-1 flex-col justify-between rounded-xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                      <Zap className="h-5 w-5" />
                    </div>
                    <span className="font-mono-label text-xs tracking-widest text-[var(--text-secondary)]">
                      03 //
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[var(--text)]">
                    Full-Stack Angular &amp; Real-Time Portals
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Building enterprise Angular (v14–19) SPAs featuring JSON-driven dynamic forms, AG Grid server-side pagination, SignalR bidirectional alerts, Leaflet GIS hotspot maps, and Chart.js financial analytics.
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--line)]/80 pt-3.5 font-mono-label text-xs">
                  <span className="text-[var(--text-secondary)]">MODULE_03</span>
                  <span className="text-[var(--emerald)]">[ACTIVE]</span>
                </div>
              </GlowCard>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Workflow Section */}
      <section className="relative z-10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[var(--emerald)]">
              WORKFLOW
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Production-minded engineering
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              A repeatable delivery pipeline from relational schema design to zero-downtime deployment.
            </p>
          </div>

          {/* 3 Stacked Horizontal Feature Cards */}
          <div className="space-y-4">
            {WORKFLOW_PRINCIPLES.map((item, idx) => {
              const Icon = workflowIcons[idx] ?? Layers;
              return (
                <GlowCard
                  key={item.title}
                  className="flex flex-col gap-4 rounded-xl p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] text-[var(--emerald)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text)] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </GlowCard>
              );
            })}
          </div>

          {/* Dashed Banner + Bash Console Card */}
          <div className="mt-8 space-y-4">
            <div className="rounded-lg border border-dashed border-[var(--line-strong)] bg-[var(--surface)] px-4 py-3 text-center font-mono-label text-xs text-[var(--mint)]">
              Schema → CQRS API → Angular UI — engineered for enterprise scale
            </div>

            <div className="overflow-hidden rounded-xl border border-[#2b4a41] bg-[#0f211d] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#2b4a41] bg-[#16302a] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f2555a]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#14f18c]/85" />
                  <span className="ml-2 font-mono-label text-xs text-[#b4c7be]">
                    omar@skytech — bash
                  </span>
                </div>
                <Terminal className="h-3.5 w-3.5 text-[#b4c7be]" />
              </div>

              <div className="space-y-3.5 p-5 font-mono-label text-xs sm:text-[13px]">
                {TERMINAL_COMMANDS.map((entry) => (
                  <div key={entry.cmd} className="space-y-1">
                    <div className="flex items-start gap-2 text-[#f2f7f3]">
                      <span className="select-none text-[#00e879]">$</span>
                      <span className="break-all">{entry.cmd}</span>
                    </div>
                    <div className="flex items-center gap-2 pl-4 text-[#00e879]/90">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{entry.output}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
