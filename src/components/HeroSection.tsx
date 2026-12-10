import { ArrowDownRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { HeroRasterCanvas } from './HeroRasterCanvas';

export function HeroSection() {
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
    <section id="top" className="bg-cerulean text-ink border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Top editorial ledger row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ink text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold">{PROFILE.role}</span>
            <span aria-hidden="true">·</span>
            <span>Laravel · UI/UX · Modern Frontend</span>
          </div>
          <div className="flex items-center gap-x-2 tabular-nums">
            <span>GitHub: @{PROFILE.handle}</span>
            <span aria-hidden="true">/</span>
            <span>Edition 2026</span>
          </div>
        </div>

        {/* Balanced 2-column architectural split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 lg:pt-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="font-mono text-xs tracking-tight">
                (Portfolio · {PROFILE.handle})
              </p>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-bold leading-[0.96] tracking-[-0.035em] text-ink">
                {PROFILE.fullName}
              </h1>

              <p className="font-display text-xl sm:text-2xl font-medium leading-[1.22] tracking-[-0.015em] text-ink max-w-xl">
                {PROFILE.headline}
              </p>

              <p className="text-base leading-relaxed text-ink/85 max-w-[56ch]">
                Front-end and full-stack developer working with Laravel, UI/UX
                design, React, TypeScript, Next.js, and Tailwind CSS to ship
                fast, structured web applications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 text-sm font-semibold border-2 border-ink hover:bg-paper hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 bg-paper text-ink px-5 py-3.5 text-sm font-semibold border-2 border-ink hover:bg-ink hover:text-cerulean transition-colors duration-150 whitespace-nowrap shrink-0"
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
            <HeroRasterCanvas />
          </div>
        </div>
      </div>

      {/* Five-tone architectural spectrum bar */}
      <div className="grid grid-cols-5 h-2 border-t-2 border-ink" aria-hidden="true">
        <div className="bg-cerulean" />
        <div className="bg-teal-slate" />
        <div className="bg-sage" />
        <div className="bg-olive" />
        <div className="bg-amber" />
      </div>
    </section>
  );
}
