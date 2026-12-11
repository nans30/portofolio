import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="grid grid-cols-5 h-1.5" aria-hidden="true">
        <div className="bg-cerulean" />
        <div className="bg-teal-slate" />
        <div className="bg-sage" />
        <div className="bg-olive" />
        <div className="bg-amber" />
      </div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-paper">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs font-mono text-paper/65">
            © 2026 {PROFILE.alias}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-6 text-xs font-mono text-paper/85">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link min-h-[44px] hover:text-paper"
          >
            <span>GitHub ({PROFILE.handle})</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="editorial-link min-h-[44px] hover:text-paper break-all sm:break-normal"
          >
            <span>{PROFILE.email}</span>
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 border border-paper/35 text-paper hover:bg-paper hover:text-ink hover:border-paper transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
