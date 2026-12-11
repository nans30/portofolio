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

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none pt-3.5 sm:pt-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        {/* Left floating liquid-glass capsule: monogram emblem only */}
        <a
          href="#top"
          aria-label={`${PROFILE.shortName} - Back to top`}
          title={PROFILE.shortName}
          className="liquid-glass liquid-glass-interactive pointer-events-auto hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full text-ink dark:text-paper hover:scale-[1.04] active:scale-[0.97] shrink-0"
        >
          <span className="relative z-10 w-8 h-8 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink flex items-center justify-center shrink-0">
            <BrandEmblem />
          </span>
        </a>

        {/* Center floating liquid-glass capsule: primary navigation links */}
        <div className="liquid-glass pointer-events-auto hidden md:flex items-center rounded-full px-2 py-1.5">
          <nav
            aria-label="Primary navigation"
            className="relative z-10 flex items-center gap-1 lg:gap-1.5 text-[13.5px] font-medium text-ink/85 dark:text-paper/80"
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
                      ? 'bg-ink/[0.09] dark:bg-paper/[0.15] text-ink dark:text-paper font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                      : 'hover:bg-ink/[0.05] dark:hover:bg-paper/[0.08] hover:text-ink dark:hover:text-paper'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px bg-ink/15 dark:bg-paper/20 shrink-0"
            />
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full hover:bg-ink/[0.05] dark:hover:bg-paper/[0.08] hover:text-ink dark:hover:text-paper transition-colors duration-150"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </a>
          </nav>
        </div>

        {/* Right floating liquid-glass cluster: Get in touch CTA + circular theme toggle */}
        <div className="pointer-events-auto hidden md:flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="liquid-glass liquid-glass-interactive inline-flex items-center rounded-full px-5 h-11 text-[13px] font-semibold tracking-tight text-ink dark:text-paper active:scale-[0.97]"
          >
            <span className="relative z-10 whitespace-nowrap">Get in touch</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="liquid-glass liquid-glass-interactive inline-flex items-center justify-center w-11 h-11 rounded-full text-ink dark:text-paper active:scale-[0.97] shrink-0"
          >
            <span className="relative z-10 flex items-center justify-center">
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>

        {/* Mobile floating liquid-glass bar */}
        <div className="liquid-glass pointer-events-auto md:hidden w-full flex items-center justify-between gap-2 rounded-full p-1.5">
          <a
            href="#top"
            aria-label={`${PROFILE.shortName} - Back to top`}
            className="relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-full"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-9 h-9 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink flex items-center justify-center shrink-0">
              <BrandEmblem />
            </span>
          </a>

          <div className="relative z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/15 dark:border-paper/20 bg-paper/45 dark:bg-paper/[0.06] text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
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

      {/* Mobile floating liquid-glass sheet */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="liquid-glass liquid-glass-sheet pointer-events-auto md:hidden mt-2.5 rounded-3xl p-5"
        >
          <nav aria-label="Mobile navigation" className="relative z-10 flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`font-display text-lg font-semibold text-ink dark:text-paper min-h-[44px] py-2 px-3 rounded-xl flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-ink/[0.08] dark:bg-paper/[0.14]'
                      : 'hover:bg-ink/[0.05] dark:hover:bg-paper/[0.08]'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}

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
