import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-teal-slate dark:bg-[#101C20] text-ink dark:text-paper transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10 sm:pb-12">
        <div className="rounded-3xl md:rounded-full border-2 border-ink dark:border-paper/20 bg-paper dark:bg-[#0D1114] px-5 sm:px-7 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display text-sm sm:text-base font-bold tracking-tight text-ink dark:text-paper">
              {PROFILE.fullName}
            </p>
            <span
              aria-hidden="true"
              className="hidden sm:inline text-ink/35 dark:text-paper/35"
            >
              ·
            </span>
            <p className="text-xs font-mono text-ink/70 dark:text-paper/70">
              © 2026 {PROFILE.alias}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-mono text-ink/85 dark:text-paper/85">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link min-h-[44px] hover:text-ink dark:hover:text-paper"
            >
              <span>GitHub ({PROFILE.handle})</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link min-h-[44px] hover:text-ink dark:hover:text-paper break-all sm:break-normal"
            >
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 h-1.5" aria-hidden="true">
        <div className="bg-cerulean" />
        <div className="bg-teal-slate" />
        <div className="bg-sage" />
        <div className="bg-olive" />
        <div className="bg-amber" />
      </div>
    </footer>
  );
}
