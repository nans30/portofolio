import { ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface WorksSectionProps {
  projects: PortfolioProject[];
  totalCount: number;
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenProject: (project: PortfolioProject, triggerEl: HTMLElement | null) => void;
}

export function WorksSection({
  projects,
  totalCount,
  activeCategory,
  onSelectCategory,
  onOpenProject,
}: WorksSectionProps) {
  const isAllView = activeCategory === 'all';

  return (
    <section id="work" className="bg-paper text-ink border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-ink items-end">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-xs text-ink/75">(Selected Works)</p>
              <p className="font-mono text-xs tabular-nums text-ink/65">
                {projects.length} / {totalCount}
              </p>
            </div>

            <div className="border-2 border-ink bg-ink p-4 text-paper">
              <svg
                viewBox="0 0 320 88"
                aria-hidden="true"
                className="w-full h-auto block"
              >
                <rect x="0" y="0" width="60" height="88" fill="#39a0c7" />
                <rect x="65" y="0" width="60" height="88" fill="#4f929a" />
                <rect x="130" y="0" width="60" height="88" fill="#65846e" />
                <rect x="195" y="0" width="60" height="88" fill="#7c7641" />
                <rect x="260" y="0" width="60" height="88" fill="#926814" />
                <circle cx="30" cy="44" r="14" fill="#0A0A0A" />
                <rect x="81" y="28" width="28" height="32" fill="#0A0A0A" />
                <polygon points="160,24 176,62 144,62" fill="#0A0A0A" />
                <line x1="195" y1="44" x2="255" y2="44" stroke="#0A0A0A" strokeWidth="4" />
                <rect x="278" y="32" width="24" height="24" fill="#FFFFFF" />
              </svg>
              <div className="mt-3 pt-2.5 border-t border-paper/20 flex items-center justify-between text-[11px] font-mono text-paper/80 tabular-nums">
                <span>Selected Archive</span>
                <span>2024 — 2026</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.05]">
              Shipped GitHub repositories and featured archive.
            </h2>
            <p className="mt-4 text-base text-ink/75 max-w-[62ch]">
              Merging recent TypeScript, React, Next.js, Three.js, and Laravel
              builds from <span className="font-mono text-sm">nans30</span> with
              foundational UI/UX and API milestones from my original portfolio.
              Select any work to inspect architecture details and live links.
            </p>
          </div>
        </div>

        {/* Category Filter Controls (Functional Buttons) */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-ink"
        >
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_FILTERS.map((filter) => {
              const active = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(filter.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium border border-ink transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-ink text-cerulean'
                      : 'bg-paper text-ink hover:bg-muted'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-ink/65 tabular-nums">
            Click any card for full case study
          </p>
        </div>

        {/* Empty State Recovery */}
        {projects.length === 0 ? (
          <div className="py-20 text-center border-b border-ink">
            <p className="font-display text-2xl font-semibold">
              No projects match this category right now.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-paper text-sm font-semibold border border-ink hover:bg-paper hover:text-ink transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          /* Asymmetric Editorial Bento Grid */
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
            {projects.map((project, idx) => {
              const isHeroSlot = isAllView && idx < 2;
              const colClass = isHeroSlot
                ? 'md:col-span-1 lg:col-span-6'
                : 'md:col-span-1 lg:col-span-4';

              return (
                <article
                  key={project.id}
                  className={`${colClass} group border border-ink bg-paper flex flex-col transition-colors duration-150 hover:bg-muted/45`}
                >
                  <button
                    type="button"
                    onClick={(e) => onOpenProject(project, e.currentTarget)}
                    className="text-left flex flex-col h-full w-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-amber"
                  >
                    {/* 4:3 Media Frame */}
                    <div
                      className={`w-full border-b border-ink overflow-hidden ${
                        isHeroSlot ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ProjectArtwork project={project} />
                    </div>

                    {/* Editorial Body */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                      <div>
                        {/* Quiet unboxed metadata line — zero pills */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink/65 tabular-nums">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-ink">
                              {project.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                          </div>
                          {project.liveUrl && (
                            <span className="text-amber font-semibold">
                              Live
                            </span>
                          )}
                        </div>

                        <h3
                          className={`mt-3 font-display font-bold tracking-tight text-ink group-hover:text-amber transition-colors ${
                            isHeroSlot
                              ? 'text-2xl sm:text-3xl leading-tight'
                              : 'text-xl sm:text-2xl leading-snug'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-ink/75 line-clamp-3">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-ink/15 flex items-center justify-between gap-3">
                        <p className="text-xs font-mono text-ink/70 truncate">
                          {project.stack.slice(0, 4).join(' · ')}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink whitespace-nowrap shrink-0">
                          <span>Inspect</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
