import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PortfolioProject, PROFILE, PROJECTS } from '../data/portfolio';
import { HeroSpatialShowcase } from './HeroSpatialShowcase';

interface HeroSectionProps {
  onOpenProject: (
    project: PortfolioProject,
    triggerEl: HTMLElement | null
  ) => void;
}

export function HeroSection({ onOpenProject }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="bg-cerulean dark:bg-[#0D1419] text-ink dark:text-paper border-b-2 border-ink dark:border-paper/20 transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 lg:pt-28 lg:pb-16">
        {/* Top editorial ledger row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ink dark:border-paper/20 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold dark:text-cerulean">{PROFILE.role}</span>
            <span aria-hidden="true">·</span>
            <span className="dark:text-paper/80">Laravel · UI/UX · Modern Frontend</span>
          </div>
          <div className="flex items-center gap-x-2 tabular-nums dark:text-paper/75">
            <span>GitHub: @{PROFILE.handle}</span>
            <span aria-hidden="true">/</span>
            <span>Edition 2026</span>
          </div>
        </div>

        {/* Balanced 2-column architectural split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 lg:pt-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="font-mono text-xs tracking-tight dark:text-cerulean">
                (Portfolio · {PROFILE.handle})
              </p>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-bold leading-[0.96] tracking-[-0.035em] text-ink dark:text-paper">
                {PROFILE.fullName}
              </h1>

              <p className="font-display text-xl sm:text-2xl font-medium leading-[1.22] tracking-[-0.015em] text-ink dark:text-paper/90 max-w-xl">
                {PROFILE.headline}
              </p>

              <p className="text-base leading-relaxed text-ink/85 dark:text-paper/70 max-w-[56ch]">
                Front-end and full-stack developer working with Laravel, UI/UX
                design, React, TypeScript, Next.js, and Tailwind CSS to ship
                fast, structured web applications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#work"
                className="inline-flex items-center justify-center min-h-[44px] bg-ink dark:bg-paper text-paper dark:text-ink px-6 py-3.5 text-sm font-semibold border-2 border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>View {PROJECTS.length} Projects</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 min-h-[44px] bg-paper dark:bg-[#141A1F] text-ink dark:text-paper px-5 py-3.5 text-sm font-semibold border-2 border-ink dark:border-paper/30 hover:bg-ink hover:text-paper dark:hover:border-paper dark:hover:bg-paper dark:hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroSpatialShowcase onOpenProject={onOpenProject} />
          </div>
        </div>
      </div>

      {/* Five-tone architectural spectrum bar */}
      <div
        className="grid grid-cols-5 h-2 border-t-2 border-ink dark:border-paper/20"
        aria-hidden="true"
      >
        <div className="bg-cerulean" />
        <div className="bg-teal-slate" />
        <div className="bg-sage" />
        <div className="bg-olive" />
        <div className="bg-amber" />
      </div>
    </section>
  );
}
