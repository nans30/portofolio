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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink/80 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-paper text-ink border-2 border-ink flex flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-cerulean border-b-2 border-ink shrink-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-ink tabular-nums">
            <span className="font-bold">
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink text-paper text-xs font-semibold border border-ink hover:bg-paper hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            <span>Close</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Showcase Pane */}
            <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-ink bg-ink">
              <div className="aspect-[4/3] lg:h-full lg:min-h-[420px] w-full">
                <ProjectArtwork project={project} />
              </div>
            </div>

            {/* Case Study Details */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-mono text-ink/65">
                    {project.categoryLabel} · {project.year} · {project.role}
                  </p>
                  <h2
                    id="project-modal-title"
                    className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.05]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1.5 font-display text-base font-medium text-ink/70">
                    {project.subtitle}
                  </p>
                  {project.impactNote && (
                    <p className="mt-2 font-mono text-xs font-semibold text-amber">
                      {project.impactNote}
                    </p>
                  )}
                </div>

                <p className="text-[15px] leading-relaxed text-ink/85">
                  {project.overview}
                </p>

                {/* Architectural Highlights */}
                <div className="pt-4 border-t border-ink/20">
                  <h3 className="font-mono text-xs font-semibold text-ink/70">
                    Key Engineering Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink/85">
                    {project.highlights.map((item, idx) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-amber tabular-nums pt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Unboxed Stack List */}
                <div className="pt-4 border-t border-ink/20">
                  <h3 className="font-mono text-xs font-semibold text-ink/70">
                    Technology Stack
                  </h3>
                  <p className="mt-2 font-mono text-xs sm:text-sm text-ink leading-relaxed">
                    {project.stack.join(' / ')}
                  </p>
                </div>
              </div>

              {/* Action Buttons / NDA Confidentiality Notice */}
              <div className="pt-5 border-t border-ink flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-sm font-semibold border-2 border-ink hover:bg-cerulean hover:text-ink transition-colors whitespace-nowrap shrink-0"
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
                    className="inline-flex items-center gap-2 bg-paper text-ink px-5 py-3 text-sm font-semibold border-2 border-ink hover:bg-ink hover:text-paper transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {project.confidential && !project.liveUrl && !project.repoUrl && (
                  <div className="w-full flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-ink/75">
                      <Lock className="w-3.5 h-3.5 text-amber shrink-0" aria-hidden="true" />
                      <span>Private production system · Protected under client NDA</span>
                    </div>
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 bg-ink text-paper px-4 py-2.5 text-xs font-semibold border-2 border-ink hover:bg-cerulean hover:text-ink transition-colors whitespace-nowrap shrink-0"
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
        <div className="px-5 sm:px-7 py-3.5 bg-muted border-t-2 border-ink flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onPrevious}
            disabled={totalFiltered <= 1}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink hover:text-amber disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous Project</span>
          </button>

          <span className="hidden sm:inline text-xs font-mono text-ink/65">
            Use ← / → keys to navigate · ESC to close
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={totalFiltered <= 1}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink hover:text-amber disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <span>Next Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
