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
      className="w-4.5 h-4.5"
      fill="none"
      aria-hidden="true"
    >
      {/* Signature slanted acute accent stroke inspired by á */}
      <path d="M15.1 3.1 L12.3 3.1 L10.1 6.5 L12.5 6.5 Z" fill="currentColor" />
      {/* Bold Neo-Swiss geometric C */}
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

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isDark = theme === 'dark';

  const capsuleSurface =
    'bg-paper/95 dark:bg-[#11171C]/95 backdrop-blur-md border border-ink/12 dark:border-paper/15 shadow-[0_8px_28px_rgba(10,10,10,0.12)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.48)] transition-colors duration-200';

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none pt-3.5 sm:pt-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        {/* Left floating capsule: monogram emblem only */}
        <a
          href="#top"
          aria-label={`${PROFILE.shortName} - Back to top`}
          title={PROFILE.shortName}
          className={`pointer-events-auto hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full text-ink dark:text-paper hover:scale-105 transition-transform duration-150 shrink-0 ${capsuleSurface}`}
        >
          <span className="w-8 h-8 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink flex items-center justify-center shrink-0">
            <BrandEmblem />
          </span>
        </a>

        {/* Center floating capsule: primary navigation links */}
        <div
          className={`pointer-events-auto hidden md:flex items-center rounded-full px-6 py-2.5 ${capsuleSurface}`}
        >
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-5 lg:gap-7 text-[13.5px] font-medium text-ink/80 dark:text-paper/75"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap shrink-0 py-0.5 transition-colors duration-150 ${
                    isActive
                      ? 'text-ink dark:text-paper font-semibold'
                      : 'hover:text-ink dark:hover:text-paper'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-0.5 hover:text-ink dark:hover:text-paper transition-colors duration-150"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          </nav>
        </div>

        {/* Right floating cluster: Get in touch CTA + circular theme toggle */}
        <div className="pointer-events-auto hidden md:flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className={`inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-tight text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink ${capsuleSurface}`}
          >
            <span className="whitespace-nowrap">Get in touch</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink shrink-0 ${capsuleSurface}`}
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile floating capsule bar */}
        <div
          className={`pointer-events-auto md:hidden w-full flex items-center justify-between gap-2 rounded-full p-1.5 ${capsuleSurface}`}
        >
          <a
            href="#top"
            aria-label={`${PROFILE.shortName} - Back to top`}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-9 h-9 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink flex items-center justify-center shrink-0">
              <BrandEmblem />
            </span>
          </a>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/15 dark:border-paper/15 text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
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
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile floating dropdown sheet */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={`pointer-events-auto md:hidden mt-2.5 rounded-3xl p-5 ${capsuleSurface}`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-lg font-semibold text-ink dark:text-paper min-h-[44px] py-2 px-2 rounded-xl hover:bg-ink/5 dark:hover:bg-paper/5 flex items-center justify-between"
              >
                <span>{link.label}</span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-ink dark:bg-paper text-paper dark:text-ink px-4 min-h-[44px] text-xs font-semibold"
            >
              <span>Get in touch</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 dark:border-paper/20 px-4 min-h-[44px] text-xs font-medium text-ink dark:text-paper"
            >
              <span>GitHub (@{PROFILE.handle})</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
