import { useEffect, useId, useState } from 'react';
import { PortfolioProject } from '../data/portfolio';

interface ProjectArtworkProps {
  project: PortfolioProject;
  className?: string;
  fit?: 'cover' | 'contain';
}

export function ProjectArtwork({
  project,
  className = '',
  fit = 'cover',
}: ProjectArtworkProps) {
  const patternId = useId();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.coverImage]);

  if (project.coverImage && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-ink ${className}`}>
        <img
          src={project.coverImage}
          alt={`${project.title}: ${project.subtitle}`}
          width={800}
          height={600}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className={`w-full h-full ${
            fit === 'contain'
              ? 'object-contain'
              : 'object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]'
          }`}
        />
      </div>
    );
  }

  // Bespoke Neo-Swiss architectural SVG composition for archive / secondary works (and resilient image fallback)
  const spec = project.graphic ?? {
    motif: 'course' as const,
    surface: 'ink' as const,
    accent: '#39a0c7',
    codeLabel: project.categoryLabel.toUpperCase(),
  };

  const bgClass =
    spec.surface === 'ink'
      ? 'bg-ink text-paper'
      : spec.surface === 'cerulean'
        ? 'bg-cerulean text-ink'
        : spec.surface === 'teal-slate'
          ? 'bg-teal-slate text-ink'
          : 'bg-muted text-ink';

  const strokeColor = spec.surface === 'ink' ? '#FFFFFF' : '#0A0A0A';

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-5 sm:p-6 ${bgClass} ${className}`}
    >
      {/* Background architectural SVG geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        className="absolute inset-0 w-full h-full opacity-90 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={patternId}
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke={strokeColor}
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#${patternId})`} />

        {spec.motif === 'course' && (
          <g>
            <rect x="40" y="45" width="160" height="110" fill="none" stroke={strokeColor} strokeWidth="2" />
            <rect x="75" y="80" width="195" height="125" fill={spec.accent} fillOpacity="0.18" stroke={spec.accent} strokeWidth="2" />
            <line x1="75" y1="115" x2="270" y2="115" stroke={spec.accent} strokeWidth="2" />
            <rect x="295" y="45" width="65" height="160" fill={strokeColor} />
            <circle cx="327" cy="95" r="14" fill="#926814" />
          </g>
        )}

        {spec.motif === 'mobile' && (
          <g>
            <rect x="135" y="28" width="130" height="244" fill="none" stroke={spec.accent} strokeWidth="2.5" />
            <rect x="152" y="54" width="96" height="96" fill={spec.accent} />
            <circle cx="200" cy="102" r="28" fill="#0A0A0A" />
            <circle cx="212" cy="96" r="22" fill={spec.accent} />
            <line x1="152" y1="176" x2="248" y2="176" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="152" y1="196" x2="220" y2="196" stroke="#65846e" strokeWidth="2" />
            <line x1="152" y1="216" x2="236" y2="216" stroke="#7c7641" strokeWidth="2" />
          </g>
        )}

        {spec.motif === 'food' && (
          <g>
            <circle cx="205" cy="148" r="88" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.5" />
            <circle cx="205" cy="148" r="56" fill="none" stroke="#0A0A0A" strokeWidth="2" strokeDasharray="6 6" />
            <rect x="44" y="44" width="76" height="76" fill="#0A0A0A" />
            <rect x="292" y="182" width="64" height="64" fill="#926814" />
            <line x1="205" y1="30" x2="205" y2="270" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="80" y1="148" x2="330" y2="148" stroke="#0A0A0A" strokeWidth="1.5" />
          </g>
        )}

        {spec.motif === 'figma' && (
          <g>
            <rect x="48" y="42" width="120" height="216" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2" />
            <rect x="190" y="42" width="162" height="102" fill="#65846e" stroke="#0A0A0A" strokeWidth="2" />
            <rect x="190" y="164" width="162" height="94" fill="#0A0A0A" />
            <circle cx="235" cy="211" r="24" fill="#39a0c7" />
            <rect x="275" y="187" width="48" height="48" fill="#926814" />
            <line x1="168" y1="93" x2="190" y2="93" stroke="#926814" strokeWidth="2.5" />
          </g>
        )}

        {spec.motif === 'restaurant' && (
          <g>
            <rect x="36" y="44" width="146" height="92" fill="none" stroke="#39a0c7" strokeWidth="2" />
            <rect x="218" y="44" width="146" height="92" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="36" y="166" width="146" height="92" fill="none" stroke="#65846e" strokeWidth="2" />
            <rect x="218" y="166" width="146" height="92" fill={spec.accent} stroke="#FFFFFF" strokeWidth="2" />
            <line x1="182" y1="90" x2="218" y2="90" stroke="#39a0c7" strokeWidth="2" />
            <line x1="109" y1="136" x2="109" y2="166" stroke="#4f929a" strokeWidth="2" />
            <line x1="291" y1="136" x2="291" y2="166" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="182" y1="212" x2="218" y2="212" stroke="#926814" strokeWidth="2" />
          </g>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs font-mono">
        <span className="tabular-nums font-semibold">{project.index}</span>
        <span>{spec.codeLabel}</span>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-4">
        <span className="font-display text-lg sm:text-xl font-bold leading-tight max-w-[16ch]">
          {project.subtitle}
        </span>
        <span className="font-mono text-xs tabular-nums opacity-75">
          {project.year}
        </span>
      </div>
    </div>
  );
}
