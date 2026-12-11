import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Lock,
  X,
} from 'lucide-react';
import { PortfolioProject } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: PortfolioProject | null;
  currentIndex: number;
  totalFiltered: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  currentIndex,
  totalFiltered,
  onClose,
  onPrevious,
  onNext,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && totalFiltered > 1) {
        event.preventDefault();
        onPrevious();
      } else if (event.key === 'ArrowRight' && totalFiltered > 1) {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, totalFiltered, onClose, onPrevious, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink/80 dark:bg-black/85 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] bg-paper dark:bg-[#101418] text-ink dark:text-paper border-2 border-ink dark:border-paper/25 flex flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 bg-cerulean dark:bg-[#14222B] border-b-2 border-ink dark:border-paper/20 shrink-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-ink dark:text-paper/90 tabular-nums">
            <span className="font-bold dark:text-cerulean">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(totalFiltered).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.sourceLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Updated {project.updatedAt}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project detail modal"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink dark:bg-cerulean text-paper dark:text-ink text-xs font-semibold border border-ink dark:border-cerulean hover:bg-paper hover:text-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors whitespace-nowrap shrink-0"
          >
            <span>Close</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
            {/* Visual Showcase Pane — Uncropped 4:3 Gallery Plate */}
            <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-ink dark:border-paper/20 bg-ink p-5 sm:p-7 flex flex-col justify-center gap-3">
              <div className="aspect-[4/3] w-full border border-paper/15 overflow-hidden bg-ink">
                <ProjectArtwork project={project} fit="contain" />
              </div>
              <div className="flex items-center justify-between gap-4 text-[11px] font-mono text-paper/60 tabular-nums">
                <span className="truncate">
                  {project.index} · {project.subtitle}
                </span>
                <span className="shrink-0">{project.year}</span>
              </div>
            </div>

            {/* Case Study Details */}
            <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-ink/65 dark:text-paper/65">
                    {project.categoryLabel} · {project.year} · {project.role}
                  </p>
                  <h2
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight leading-[1.08]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1 font-display text-sm sm:text-base font-medium text-ink/70 dark:text-paper/75">
                    {project.subtitle}
                  </p>
                  {project.impactNote && (
                    <p className="mt-1.5 font-mono text-xs font-semibold text-amber dark:text-cerulean">
                      {project.impactNote}
                    </p>
                  )}
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-ink/85 dark:text-paper/80">
                  {project.overview}
                </p>

                {/* Architectural Highlights */}
                <div className="pt-3.5 border-t border-ink/20 dark:border-paper/15">
                  <h3 className="font-mono text-xs font-semibold text-ink/70 dark:text-paper/65">
                    Key Engineering Highlights
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink/85 dark:text-paper/80">
                    {project.highlights.map((item, idx) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-amber dark:text-cerulean tabular-nums pt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Unboxed Stack List */}
                <div className="pt-3.5 border-t border-ink/20 dark:border-paper/15">
                  <h3 className="font-mono text-xs font-semibold text-ink/70 dark:text-paper/65">
                    Technology Stack
                  </h3>
                  <p className="mt-1.5 font-mono text-xs sm:text-sm text-ink dark:text-paper/90 leading-relaxed">
                    {project.stack.join(' / ')}
                  </p>
                </div>
              </div>

              {/* Action Buttons / NDA Confidentiality Notice */}
              <div className="pt-4 border-t border-ink dark:border-paper/20 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink dark:bg-cerulean text-paper dark:text-ink px-5 py-3 text-sm font-semibold border-2 border-ink dark:border-cerulean hover:bg-cerulean hover:text-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{project.liveLabel ?? 'Open Live Demo'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-paper dark:bg-[#161C22] text-ink dark:text-paper px-5 py-3 text-sm font-semibold border-2 border-ink dark:border-paper/30 hover:bg-ink hover:text-paper dark:hover:border-cerulean dark:hover:text-cerulean transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {!project.liveUrl && !project.repoUrl && (
                  <div className="w-full flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-ink/75 dark:text-paper/70">
                      {project.confidential && (
                        <Lock className="w-3.5 h-3.5 text-amber dark:text-cerulean shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {project.confidential
                          ? 'Private production system · Protected under client NDA'
                          : `${project.sourceLabel} · ${project.role}`}
                      </span>
                    </div>
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 bg-ink dark:bg-cerulean text-paper dark:text-ink px-4 py-2.5 text-xs font-semibold border-2 border-ink dark:border-cerulean hover:bg-cerulean hover:text-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Discuss Similar Build</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prev / Next Bar */}
        <div className="px-5 sm:px-7 py-3.5 bg-muted dark:bg-[#0B0D0F] border-t-2 border-ink dark:border-paper/20 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onPrevious}
            disabled={totalFiltered <= 1}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink dark:text-paper hover:text-amber dark:hover:text-cerulean disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous Project</span>
          </button>

          <span className="hidden sm:inline text-xs font-mono text-ink/65 dark:text-paper/55">
            Use ← / → keys to navigate · ESC to close
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={totalFiltered <= 1}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink dark:text-paper hover:text-amber dark:hover:text-cerulean disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <span>Next Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
