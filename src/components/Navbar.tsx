import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-cerulean dark:bg-[#0D1114]/95 dark:backdrop-blur-sm border-b-2 border-ink dark:border-paper/20 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-ink dark:text-paper whitespace-nowrap shrink-0"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink dark:text-paper/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="editorial-link whitespace-nowrap shrink-0 py-1 dark:hover:text-cerulean"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + Primary GitHub action */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center justify-center w-9 h-9 border border-ink dark:border-paper/25 bg-paper dark:bg-[#141A1F] text-ink dark:text-cerulean hover:bg-ink hover:text-cerulean dark:hover:bg-cerulean dark:hover:text-ink dark:hover:border-cerulean transition-colors duration-150 shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink dark:bg-cerulean text-paper dark:text-ink px-4 py-2 text-xs font-semibold tracking-tight border border-ink dark:border-cerulean hover:bg-paper hover:text-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile controls: Theme toggle + Menu button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-11 h-11 border border-ink dark:border-paper/25 bg-paper dark:bg-[#141A1F] text-ink dark:text-cerulean hover:bg-ink hover:text-cerulean dark:hover:bg-cerulean dark:hover:text-ink transition-colors"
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
            className="inline-flex items-center justify-center w-11 h-11 border border-ink dark:border-paper/25 bg-paper dark:bg-[#141A1F] text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-cerulean dark:hover:text-ink transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-paper dark:bg-[#0D1114] border-b-2 border-ink dark:border-paper/20 px-4 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-xl font-semibold text-ink dark:text-paper py-2 border-b border-ink/15 dark:border-paper/15 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-ink dark:bg-cerulean text-paper dark:text-ink px-4 py-3 text-sm font-semibold border border-ink dark:border-cerulean"
            >
              <span>Visit GitHub (nans30)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
