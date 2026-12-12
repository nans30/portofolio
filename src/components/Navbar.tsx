import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Works', href: '#work' },
  { id: 'skills', label: 'Skill', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

function BrandEmblem() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      aria-hidden="true"
    >
      <path d="M15.1 3.1 L12.3 3.1 L10.1 6.5 L12.5 6.5 Z" fill="currentColor" />
      <path
        d="M16.2 10.8 A5.2 5.2 0 1 0 16.2 18.0"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Deterministic scroll-spy that works reliably across tall sections and resets cleanly in Hero
  useEffect(() => {
    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        setActiveSection('');
        return;
      }

      if (scrollY + viewportH >= docH - 64) {
        setActiveSection('contact');
        return;
      }

      const probeY = viewportH * 0.32;
      let current = '';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = link.id;
        }
      }

      setActiveSection(current);
    };

    const scheduleCheck = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeActiveSection);
      }
    };

    computeActiveSection();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isDark = theme === 'dark';
  const activeSectionLabel =
    NAV_LINKS.find((l) => l.id === activeSection)?.label ?? PROFILE.shortName;

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none pt-3 sm:pt-4 lg:pt-5 px-3 sm:px-6 lg:px-8">
      {/* Tap-outside backdrop for mobile menu */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-0 pointer-events-auto md:hidden bg-ink/30 dark:bg-black/50"
        />
      )}

      <div className="relative z-10 max-w-[920px] mx-auto">
        {/* Desktop Unified Single-Bar Liquid Glass Navbar */}
        <div className="liquid-glass pointer-events-auto hidden md:flex items-center justify-between gap-4 rounded-full pl-2 pr-2 py-1.5">
          {/* Left: Monogram + Brand Wordmark */}
          <a
            href="#top"
            aria-label={`${PROFILE.shortName} - Back to top`}
            className="relative z-10 inline-flex items-center gap-2.5 pl-0.5 pr-2.5 h-10 rounded-full text-ink dark:text-paper hover:bg-ink/8 dark:hover:bg-paper/10 transition-colors duration-150 shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink flex items-center justify-center shrink-0">
              <BrandEmblem />
            </span>
            <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Center: Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="relative z-10 flex items-center gap-0.5 lg:gap-1 text-[13.5px] font-medium text-ink dark:text-paper"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full transition-colors duration-150 ${
                    isActive
                      ? 'bg-ink text-paper dark:bg-paper dark:text-ink font-semibold'
                      : 'text-ink/80 dark:text-paper/80 hover:bg-ink/10 hover:text-ink dark:hover:bg-paper/14 dark:hover:text-paper'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px bg-ink/18 dark:bg-paper/18 shrink-0"
            />
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-ink/80 dark:text-paper/80 hover:bg-ink/10 hover:text-ink dark:hover:bg-paper/14 dark:hover:text-paper transition-colors duration-150"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
          </nav>

          {/* Right: Theme Toggle + Solid High-Contrast Primary CTA */}
          <div className="relative z-10 flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink/15 dark:border-paper/20 bg-paper/45 dark:bg-paper/[0.08] text-ink dark:text-paper hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper active:scale-[0.96] transition-colors duration-150 shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center h-10 px-4.5 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink text-[13px] font-semibold tracking-tight hover:opacity-85 active:scale-[0.97] transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span>Get in touch</span>
            </a>
          </div>
        </div>

        {/* Mobile Unified Single-Bar Liquid Glass Navbar */}
        <div className="liquid-glass pointer-events-auto md:hidden w-full flex items-center justify-between gap-2 rounded-full pl-1.5 pr-1.5 py-1.5">
          <a
            href="#top"
            aria-label={`${PROFILE.shortName} - Back to top`}
            className="relative z-10 inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-full min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-9 h-9 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink flex items-center justify-center shrink-0">
              <BrandEmblem />
            </span>
            <span className="font-mono text-xs font-semibold text-ink dark:text-paper truncate">
              {activeSectionLabel}
            </span>
          </a>

          <div className="relative z-10 flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/15 dark:border-paper/20 bg-paper/55 dark:bg-paper/[0.08] text-ink dark:text-paper active:scale-[0.96] transition-colors"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink active:scale-[0.96] transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Sheet (clean solid surface for high contrast & R-10 compliance) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="relative z-10 pointer-events-auto md:hidden max-w-[920px] mx-auto mt-2.5 rounded-3xl border border-ink/15 dark:border-paper/20 bg-paper dark:bg-[#11161C] shadow-[0_18px_40px_-12px_rgba(10,10,10,0.28)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.65)] p-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`font-display text-base font-semibold min-h-[44px] py-2 px-3.5 rounded-xl flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                      : 'text-ink dark:text-paper hover:bg-muted dark:hover:bg-paper/10'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="font-mono text-[11px] opacity-80">Current</span>
                  )}
                </a>
              );
            })}

            <div className="mt-2.5 pt-2.5 border-t border-ink/15 dark:border-paper/15 grid grid-cols-2 gap-2">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-ink dark:bg-paper text-paper dark:text-ink px-3 min-h-[44px] text-xs font-semibold whitespace-nowrap"
              >
                <span>Get in touch</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/25 dark:border-paper/25 px-3 min-h-[44px] text-xs font-semibold text-ink dark:text-paper whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
