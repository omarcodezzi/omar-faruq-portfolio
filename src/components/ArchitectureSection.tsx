import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/resume';
import { GlowCard } from './GlowCard';
import { ProjectVisual } from './ProjectVisual';

type FilterTab = 'All' | ProjectCategory;

export const ArchitectureSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [fullSize, setFullSize] = useState(false);

  const portals = useMemo(
    () => PROJECTS.filter((p) => p.category === 'Portals & Apps'),
    []
  );
  const erps = useMemo(
    () => PROJECTS.filter((p) => p.category === 'ERP & FinTech'),
    []
  );
  const personal = useMemo(
    () => PROJECTS.filter((p) => p.category === 'Personal Projects'),
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setSlideIdx(0);
    setFullSize(false);
  };

  const renderGroup = (heading: string, items: ProjectItem[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <h3 className="font-mono-label text-xs font-semibold tracking-[0.18em] text-[var(--text-secondary)]">
            {heading}
          </h3>
          <span className="font-mono-label text-[11px] text-[var(--emerald)]">
            ({items.length})
          </span>
          <div className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((project) => (
            <GlowCard
              key={project.id}
              onClick={() => openModal(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(project);
                }
              }}
              className="group cursor-pointer overflow-hidden rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Top 16:9 Preview */}
              <div className="relative border-b border-[var(--line)]">
                <ProjectVisual theme={project.visualTheme} />

                <span className="font-mono-label absolute left-3 top-3 z-20 rounded-full border border-[var(--line)] bg-[var(--surface-translucent)] px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)] backdrop-blur-sm">
                  {project.slides.length}{' '}
                  {project.slides.length === 1 ? 'blueprint' : 'blueprints'}
                </span>

                <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-label inline-flex items-center gap-1 rounded-full border border-[var(--teal)]/50 bg-[var(--surface-translucent)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--teal)] backdrop-blur-sm transition-colors hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
                    >
                      live
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                  {project.featured && (
                    <span className="font-mono-label rounded-full border border-[var(--emerald)]/50 bg-[var(--surface-translucent)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--emerald)] backdrop-blur-sm">
                      featured
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--teal)]">
                      {project.subtitle}
                    </span>
                    <h4 className="mt-1 text-lg font-bold text-[var(--text)] transition-colors group-hover:text-[var(--emerald)]">
                      {project.title}
                    </h4>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--emerald)]" />
                </div>

                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--line)] bg-[var(--elevated)] px-2 py-0.5 font-mono-label text-[10px] text-[var(--text)]/85"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono-label px-1.5 text-[10px] text-[var(--text-secondary)]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-label inline-flex items-center gap-1 text-[11px] font-medium text-[var(--emerald)] hover:underline"
                    >
                      Visit site
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    );
  };

  const activeSlide = selectedProject
    ? selectedProject.slides[slideIdx] ?? selectedProject.slides[0]
    : null;

  return (
    <section id="architecture" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Tabs */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[var(--emerald)]">
              SYSTEM ARCHITECTURE
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Architecture showcase
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
              Enterprise platforms across civic governance, FinTech gateways, and ERPs—plus live personal products shipped to production.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap rounded-lg border border-[var(--line)] bg-[var(--surface)] p-1"
          >
            {(
              ['All', 'Portals & Apps', 'ERP & FinTech', 'Personal Projects'] as FilterTab[]
            ).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3.5 py-1.5 font-mono-label text-xs transition-all ${
                    active
                      ? 'border border-[var(--emerald)]/50 bg-[var(--elevated)] text-[var(--emerald)]'
                      : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grids */}
        <div className="space-y-12">
          {(filter === 'All' || filter === 'Portals & Apps') &&
            renderGroup('PORTALS & APPLICATIONS', portals)}
          {(filter === 'All' || filter === 'ERP & FinTech') &&
            renderGroup('FINTECH & ENTERPRISE ERP', erps)}
          {(filter === 'All' || filter === 'Personal Projects') &&
            renderGroup('PERSONAL & LIVE PROJECTS', personal)}
        </div>
      </div>

      {/* Interactive Project Modal (portaled above fixed navbar) */}
      {selectedProject &&
        activeSlide &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl transition-all ${
                fullSize ? 'max-w-5xl' : 'max-w-3xl'
              }`}
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface-translucent)] px-5 py-4 backdrop-blur-md">
                <div className="min-w-0">
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--teal)]">
                    {selectedProject.subtitle} · {selectedProject.period}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="truncate text-lg font-bold text-[var(--text)] sm:text-xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--emerald-btn)] px-3 py-1.5 font-mono-label text-[11px] font-semibold text-[#03140c] transition-colors hover:bg-[#20d9c2]"
                    >
                      Visit Live
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setFullSize((prev) => !prev)}
                    className="hidden items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--elevated)] px-2.5 py-1.5 font-mono-label text-[11px] text-[var(--text-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--text)] sm:inline-flex"
                  >
                    {fullSize ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" /> Compact
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" /> Full size
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--elevated)] text-[var(--text-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {/* Carousel Visual */}
                <div className="relative overflow-hidden rounded-xl border border-[var(--line)]">
                  <ProjectVisual theme={selectedProject.visualTheme} compact={!fullSize} />

                  <div className="border-t border-[var(--line)] bg-[var(--code-bg)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[var(--text)]">
                          {activeSlide.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {activeSlide.caption}
                        </p>
                      </div>
                      <span className="font-mono-label text-xs text-[var(--emerald)]">
                        {slideIdx + 1} / {selectedProject.slides.length}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {activeSlide.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded border border-[var(--line)] bg-[var(--surface)] px-3 py-2"
                        >
                          <div className="font-mono-label text-[10px] uppercase text-[var(--text-secondary)]">
                            {m.label}
                          </div>
                          <div className="mt-0.5 truncate font-mono-label text-xs font-semibold text-[var(--emerald)]">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedProject.slides.length > 1 && (
                      <div className="mt-3 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx(
                              (prev) =>
                                (prev - 1 + selectedProject.slides.length) %
                                selectedProject.slides.length
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--line)] bg-[var(--elevated)] text-[var(--text)] hover:border-[var(--emerald)]"
                          aria-label="Previous slide"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>

                        <div className="flex gap-1.5">
                          {selectedProject.slides.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`Slide ${idx + 1}`}
                              onClick={() => setSlideIdx(idx)}
                              className={`h-2 rounded-full transition-all ${
                                idx === slideIdx
                                  ? 'w-6 bg-[var(--emerald)]'
                                  : 'w-2 bg-[var(--line-strong)]'
                              }`}
                            />
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx(
                              (prev) => (prev + 1) % selectedProject.slides.length
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--line)] bg-[var(--elevated)] text-[var(--text)] hover:border-[var(--emerald)]"
                          aria-label="Next slide"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Overview & Key Contributions */}
                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="font-mono-label text-xs uppercase tracking-widest text-[var(--emerald)]">
                      OVERVIEW
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text)]/90">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono-label text-xs uppercase tracking-widest text-[var(--emerald)]">
                      KEY CONTRIBUTIONS
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {selectedProject.contributions.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--emerald)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architecture Breakdown Grid */}
                  <div>
                    <h4 className="font-mono-label mb-2.5 text-xs uppercase tracking-widest text-[var(--emerald)]">
                      SYSTEM ARCHITECTURE
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { label: 'Frontend', val: selectedProject.architecture.frontend },
                        { label: 'Backend', val: selectedProject.architecture.backend },
                        { label: 'Data Layer', val: selectedProject.architecture.dataLayer },
                        { label: 'Impact', val: selectedProject.architecture.impact },
                      ].map((block) => (
                        <div
                          key={block.label}
                          className="rounded-lg border border-[var(--line)] bg-[var(--elevated)]/70 p-3.5"
                        >
                          <div className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--teal)]">
                            {block.label}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text)]/90">
                            {block.val}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stack Chips */}
                  <div>
                    <h4 className="font-mono-label mb-2.5 text-xs uppercase tracking-widest text-[var(--emerald)]">
                      STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--line)] bg-[var(--elevated)] px-3 py-1 font-mono-label text-xs text-[var(--text)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
