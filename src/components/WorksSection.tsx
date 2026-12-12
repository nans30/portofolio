import { useRef } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface WorksSectionProps {
  projects: PortfolioProject[];
  totalFilteredCount: number;
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageStartIndex: number;
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onPageChange: (page: number) => void;
  onOpenProject: (project: PortfolioProject, triggerEl: HTMLElement | null) => void;
}

export function WorksSection({
  projects,
  totalFilteredCount,
  totalCount,
  currentPage,
  totalPages,
  pageStartIndex,
  activeCategory,
  onSelectCategory,
  onPageChange,
  onOpenProject,
}: WorksSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleGoToPage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) return;
    onPageChange(nextPage);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const rangeStart = totalFilteredCount === 0 ? 0 : pageStartIndex + 1;
  const rangeEnd = pageStartIndex + projects.length;

  const getCardLayout = (idx: number, count: number) => {
    if (count === 5) {
      return idx < 2
        ? { colClass: 'md:col-span-1 lg:col-span-6', isWide: true }
        : { colClass: 'md:col-span-1 lg:col-span-4', isWide: false };
    }
    if (count === 4 || count === 2 || count === 1) {
      return { colClass: 'md:col-span-1 lg:col-span-6', isWide: true };
    }
    return { colClass: 'md:col-span-1 lg:col-span-4', isWide: false };
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="bg-muted dark:bg-[#111518] text-ink dark:text-paper border-b-2 border-ink dark:border-paper/20 transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-ink dark:border-paper/20 items-end">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-xs text-ink/75 dark:text-cerulean">
                (Selected Works)
              </p>
              <p className="font-mono text-xs tabular-nums text-ink/65 dark:text-paper/65">
                {totalFilteredCount} / {totalCount}
              </p>
            </div>

            <div className="rounded-2xl border-2 border-ink dark:border-paper/25 bg-ink p-4 text-paper overflow-hidden">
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
                <span>2024 - 2026</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.05]">
              Production systems, GitHub builds, and featured archive.
            </h2>
            <p className="mt-4 text-base text-ink/75 dark:text-paper/70 max-w-[62ch]">
              Spanning confidential Laravel &amp; PostgreSQL production software
              (GovTech, HealthTech SIMRS, retail POS, export platforms) alongside
              open-source React, TypeScript, and mobile repositories. Select any
              work to inspect full architecture highlights.
            </p>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-ink dark:border-paper/20"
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
                  className={`px-3.5 sm:px-4 min-h-[44px] py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper font-semibold'
                      : 'bg-paper text-ink border-ink/25 hover:border-ink dark:bg-[#12161A] dark:text-paper/85 dark:border-paper/20 dark:hover:border-paper/50 dark:hover:bg-[#1B2228]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-ink/70 dark:text-paper/75 tabular-nums">
            Showing {String(rangeStart).padStart(2, '0')}-
            {String(rangeEnd).padStart(2, '0')} of{' '}
            {String(totalFilteredCount).padStart(2, '0')} works
          </p>
        </div>

        {/* Empty State Recovery */}
        {projects.length === 0 ? (
          <div className="py-20 text-center border-b border-ink dark:border-paper/20">
            <p className="font-display text-2xl font-semibold">
              No projects match this category right now.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-6 inline-flex items-center gap-2 min-h-[44px] rounded-xl px-5 py-2.5 bg-ink dark:bg-paper text-paper dark:text-ink text-sm font-semibold border border-ink dark:border-paper hover:bg-paper hover:text-ink transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          <>
            {/* Balanced Editorial Bento Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
              {projects.map((project, idx) => {
                const { colClass, isWide } = getCardLayout(idx, projects.length);

                return (
                  <article
                    key={project.id}
                    className={`${colClass} group rounded-2xl overflow-hidden border border-ink/20 dark:border-paper/20 bg-paper dark:bg-[#12161A] flex flex-col transition-colors duration-150 hover:border-ink/55 hover:bg-muted/45 dark:hover:bg-[#181E24] dark:hover:border-paper/45`}
                  >
                    <button
                      type="button"
                      onClick={(e) => onOpenProject(project, e.currentTarget)}
                      className="text-left flex flex-col h-full w-full rounded-2xl focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-3 focus-visible:ring-amber dark:focus-visible:ring-paper"
                    >
                      {/* Media Frame */}
                      <div
                        className={`w-full border-b border-ink/15 dark:border-paper/15 overflow-hidden ${
                          isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                        }`}
                      >
                        <ProjectArtwork project={project} />
                      </div>

                      {/* Editorial Body */}
                      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                        <div>
                          {/* Quiet unboxed metadata line */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink/65 dark:text-paper/65 tabular-nums">
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-ink dark:text-paper">
                                {project.index}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.categoryLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{project.year}</span>
                            </div>
                            {project.confidential ? (
                              <span className="text-amber dark:text-cerulean font-semibold">
                                Private · NDA
                              </span>
                            ) : project.liveUrl ? (
                              <span className="text-amber dark:text-cerulean font-semibold">
                                Live
                              </span>
                            ) : null}
                          </div>

                          <h3
                            className={`mt-3 font-display font-bold tracking-tight text-ink dark:text-paper group-hover:text-amber dark:group-hover:text-cerulean transition-colors ${
                              isWide
                                ? 'text-2xl sm:text-3xl leading-tight'
                                : 'text-xl sm:text-2xl leading-snug'
                            }`}
                          >
                            {project.title}
                          </h3>

                          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-ink/75 dark:text-paper/70 line-clamp-3">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-ink/15 dark:border-paper/15 flex items-center justify-between gap-3">
                          <p className="text-xs font-mono text-ink/75 dark:text-paper/75 truncate">
                            {project.stack.slice(0, 4).join(' · ')}
                          </p>
                          <span className="text-xs font-semibold text-ink dark:text-paper whitespace-nowrap shrink-0 underline-offset-4 group-hover:underline">
                            Inspect
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Editorial Pagination Bar */}
            {totalPages > 1 && (
              <nav
                aria-label="Portfolio works pagination"
                className="mt-12 pt-6 border-t-2 border-ink dark:border-paper/20 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <p className="font-mono text-xs text-ink/75 dark:text-paper/75 tabular-nums">
                  Page {String(currentPage).padStart(2, '0')} of{' '}
                  {String(totalPages).padStart(2, '0')} · Showing{' '}
                  {String(rangeStart).padStart(2, '0')}-
                  {String(rangeEnd).padStart(2, '0')} of{' '}
                  {String(totalFilteredCount).padStart(2, '0')}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleGoToPage(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="inline-flex items-center gap-1.5 sm:gap-2 h-11 px-3.5 sm:px-4 rounded-xl border border-ink/25 dark:border-paper/25 bg-paper dark:bg-[#12161A] text-ink dark:text-paper text-xs sm:text-sm font-semibold hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper disabled:opacity-35 disabled:hover:bg-paper disabled:hover:text-ink disabled:hover:border-ink/25 dark:disabled:hover:bg-[#12161A] dark:disabled:hover:text-paper dark:disabled:hover:border-paper/25 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNum = index + 1;
                      const isCurrent = pageNum === currentPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handleGoToPage(pageNum)}
                          aria-label={`Go to page ${pageNum}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`min-w-[44px] h-11 px-3 rounded-xl border font-mono text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                            isCurrent
                              ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                              : 'bg-paper text-ink border-ink/25 hover:border-ink hover:bg-muted dark:bg-[#12161A] dark:text-paper dark:border-paper/25 dark:hover:border-paper/55 dark:hover:bg-[#1B2228]'
                          }`}
                        >
                          {String(pageNum).padStart(2, '0')}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGoToPage(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className="inline-flex items-center gap-1.5 sm:gap-2 h-11 px-3.5 sm:px-4 rounded-xl border border-ink/25 dark:border-paper/25 bg-paper dark:bg-[#12161A] text-ink dark:text-paper text-xs sm:text-sm font-semibold hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper disabled:opacity-35 disabled:hover:bg-paper disabled:hover:text-ink disabled:hover:border-ink/25 dark:disabled:hover:bg-[#12161A] dark:disabled:hover:text-paper dark:disabled:hover:border-paper/25 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}
