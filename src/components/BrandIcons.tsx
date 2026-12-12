export type SkillIconKey =
  | 'laravel'
  | 'figma'
  | 'react'
  | 'typescript'
  | 'nextjs'
  | 'tailwind'
  | 'javascript'
  | 'html5'
  | 'threejs'
  | 'supabase'
  | 'nodejs'
  | 'mariadb'
  | 'flutter'
  | 'git'
  | 'php';

interface BrandIconProps {
  name: SkillIconKey;
  className?: string;
}

export function BrandIcon({ name, className = 'w-6 h-6' }: BrandIconProps) {
  switch (name) {
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M22.84 7.72L18.42 5.17a.75.75 0 0 0-.75 0l-4.42 2.55a.75.75 0 0 0-.38.65v4.36l-3.04 1.75V5.17a.75.75 0 0 0-.37-.65L5.04 1.97a.75.75 0 0 0-.75 0L1.16 3.78a.75.75 0 0 0-.38.65v10.22c0 .27.14.52.38.65l7.91 4.57a.75.75 0 0 0 .75 0l4.42-2.55 4.42-2.55 4.18-2.42a.75.75 0 0 0 .38-.65V8.37a.75.75 0 0 0-.38-.65Z"
            stroke="#FF2D20"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M1.16 4.43l4.26 2.46 4.41-2.46M5.42 6.89v9.84M9.83 14.48l4.42 2.55v4.85M13.25 8.37l4.8 2.77 4.79-2.77M18.05 11.14v5.15M5.42 16.73l4.41-2.25M13.25 12.73l4.8 2.77"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 1 1 0-7Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" fill="#FF7262" />
          <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z" fill="#1ABCFE" />
          <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5Z" fill="#A259FF" />
          <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0Z" fill="#0ACF83" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="2.15" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#3178C6" />
          <path d="M6.2 12.2h6.2v1.6h-2.2V19H8.4v-5.2H6.2v-1.6Z" fill="#FFFFFF" />
          <path
            d="M13.4 17.5c.6.4 1.3.7 2.1.7.9 0 1.5-.3 1.5-.9 0-.5-.4-.8-1.5-1.1-1.5-.4-2.3-1-2.3-2.2 0-1.3 1.1-2.2 2.9-2.2 1 0 1.8.2 2.4.6l-.6 1.4c-.5-.3-1.2-.5-1.8-.5-.8 0-1.2.3-1.2.8 0 .5.4.7 1.6 1.1 1.5.4 2.2 1.1 2.2 2.2 0 1.4-1.1 2.3-3.1 2.3-1.1 0-2.1-.3-2.8-.8l.6-1.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="10" className="fill-ink dark:fill-paper" />
          <path
            d="M8.4 16.4V7.6h1.55l5.95 8.85c-.48.35-1.01.64-1.58.85L9.9 10.6v5.8H8.4Z"
            className="fill-paper dark:fill-ink"
          />
          <rect
            x="14.3"
            y="7.6"
            width="1.5"
            height="6.1"
            className="fill-paper dark:fill-ink"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#F7DF1E" />
          <path
            d="M11.6 11.4v5.7c0 1.8-1 2.7-2.7 2.7-1.1 0-1.9-.5-2.4-1.3l1.3-.9c.3.5.6.8 1.1.8.6 0 .9-.3.9-1.2v-5.8h1.8Z"
            fill="#0A0A0A"
          />
          <path
            d="M13.5 17.5c.5.5 1.3.9 2.2.9.9 0 1.4-.4 1.4-.9 0-.6-.4-.8-1.5-1.2-1.5-.5-2.4-1.1-2.4-2.4 0-1.4 1.1-2.4 2.9-2.4 1.1 0 1.9.3 2.5.8l-.8 1.3c-.5-.4-1.1-.6-1.7-.6-.8 0-1.2.3-1.2.8 0 .5.4.8 1.6 1.2 1.5.5 2.3 1.1 2.3 2.4 0 1.5-1.2 2.5-3.1 2.5-1.3 0-2.3-.4-3-1.1l.8-1.3Z"
            fill="#0A0A0A"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4Z" fill="#E34F26" />
          <path d="M12 4.4v15.2l5.2-1.43L18.45 4.4H12Z" fill="#EF652A" />
          <path
            d="M12 9.8H8.6l-.22-2.4H12V5.1H6.2l.65 7.1H12V9.8Zm0 5.95-.01.01-2.45-.66-.16-1.75H7.22l.3 3.45 4.47 1.24.01-.01v-2.28Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.8v2.4h2.98l-.28 2.9-2.7.73v2.28l4.48-1.24.53-5.95.07-.82H12Zm0-4.7v2.3h5.6l.05-.55.12-1.2.05-.55H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'threejs':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`${className} text-ink dark:text-paper`}
        >
          <path
            d="M4.2 4.2 19.8 8.7 8.7 19.8 4.2 4.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.45 14.25 14.25 6.45 12 12 6.45Z"
            stroke="#39a0c7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M8.1 5.3 10.35 13.1 6.45 12M12 6.45 15.9 7.6 14.25 14.25M10.35 13.1 14.25 14.25 8.7 19.8"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M13.5 21.2c-.55.69-1.66.31-1.67-.58L11.65 13h7.9c1.04 0 1.62 1.21.97 2.02l-7.02 6.18Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.5 2.8c.55-.69 1.66-.31 1.67.58L12.35 11h-7.9c-1.04 0-1.62-1.21-.97-2.02L10.5 2.8Z"
            fill="#249361"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z"
            stroke="#5FA04E"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 15.3V8.7l5.2 6.6V8.7"
            stroke="#5FA04E"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'mariadb':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#39a0c7" strokeWidth="1.65" />
          <path
            d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
            stroke="#39a0c7"
            strokeWidth="1.65"
          />
          <path
            d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
            stroke="#4f929a"
            strokeWidth="1.65"
          />
        </svg>
      );

    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path d="M14.3 2.5 4.8 12l3 3 12.5-12.5h-6Z" fill="#54C5F8" />
          <path d="M14.3 11.2 9.2 16.3l3 3 8.1-8.1h-6Z" fill="#29B6F6" />
          <path d="M12.2 19.3 14.3 21.5h6l-5.1-5.2-3 3Z" fill="#01579B" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="1.8"
            transform="rotate(45 12 2.2)"
            fill="#F05032"
          />
          <circle cx="12" cy="9.2" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.2" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12.2" r="1.4" fill="#FFFFFF" />
          <path
            d="M10.1 7.3 12 9.2v6M12 9.2l3.5 3"
            stroke="#FFFFFF"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <path
            d="M6.2 14.3 7.2 9.7h2c1 0 1.6.5 1.4 1.5-.2 1-.9 1.6-2 1.6H7.6l-.3 1.5H6.2Zm1.7-2.4h.7c.5 0 .8-.2.9-.7.1-.4-.1-.6-.6-.6h-.7l-.3 1.3Zm3.3 2.4 1-4.6h1.1l-.3 1.4h.9c.9 0 1.3.4 1.1 1.3l-.4 1.9h-1.1l.4-1.7c.1-.4 0-.6-.4-.6h-.7l-.5 2.3h-1.1Zm4.4 0 1-4.6h2c1 0 1.6.5 1.4 1.5-.2 1-.9 1.6-2 1.6h-1l-.3 1.5h-1.1Zm1.7-2.4h.7c.5 0 .8-.2.9-.7.1-.4-.1-.6-.6-.6h-.7l-.3 1.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
