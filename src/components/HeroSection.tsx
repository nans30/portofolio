import { lazy, Suspense } from 'react';
import { PortfolioProject, PROFILE } from '../data/portfolio';

const LazyHeroSpatialShowcase = lazy(() =>
  import('./HeroSpatialShowcase').then((mod) => ({
    default: mod.HeroSpatialShowcase,
  }))
);

interface HeroSectionProps {
  onOpenProject: (
    project: PortfolioProject,
    triggerEl: HTMLElement | null
  ) => void;
}

export function HeroSection({ onOpenProject }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-cerulean dark:bg-[#0D1419] text-ink dark:text-paper border-b-2 border-ink dark:border-paper/20 transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 lg:pt-28 lg:pb-16">
        {/* Top editorial ledger row */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-6 border-b border-ink dark:border-paper/20 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold dark:text-cerulean">{PROFILE.role}</span>
            <span aria-hidden="true">·</span>
            <span className="dark:text-paper/80">UI/UX · Frontend</span>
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

              <h1 className="font-display text-[2.5rem] sm:text-6xl xl:text-[4.5rem] font-bold leading-[0.96] tracking-[-0.035em] text-ink dark:text-paper">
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
                className="inline-flex items-center justify-center min-h-[46px] rounded-xl bg-ink dark:bg-paper text-paper dark:text-ink px-6 py-3 text-sm font-semibold border-2 border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Portfolio</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Suspense
              fallback={
                <div className="w-full h-full flex flex-col justify-between gap-4">
                  <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] lg:min-h-[380px] w-full flex items-center justify-center p-2">
                    <img
                      src="/images/cover-warisan-wangsa.jpg"
                      alt="Warisan Wangsa featured project preview"
                      width={1200}
                      height={598}
                      fetchPriority="high"
                      className="w-full max-w-md aspect-[4/3] object-cover rounded-2xl border-2 border-ink dark:border-paper/25 shadow-[0_18px_36px_rgba(10,10,10,0.22)]"
                    />
                  </div>
                  <div className="rounded-2xl border border-ink/20 dark:border-paper/20 bg-paper/95 dark:bg-[#13191F] px-4 py-3 h-[68px]" />
                </div>
              }
            >
              <LazyHeroSpatialShowcase onOpenProject={onOpenProject} />
            </Suspense>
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
