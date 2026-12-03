import { site } from '../data/site'

interface LogoProps {
  className?: string
  tone?: 'light' | 'dark'
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="currentColor" opacity="0.12" />
      <path
        d="M14 19c-2 6-1 13 3 17 4 3 10 3 14 0 4-4 5-11 3-17z"
        fill="currentColor"
      />
      <ellipse cx="24" cy="19" rx="10" ry="3.4" fill="currentColor" opacity="0.55" />
      <rect
        x="22.6"
        y="6"
        width="2.8"
        height="16"
        rx="1.4"
        fill="currentColor"
        transform="rotate(18 24 19)"
      />
      <rect
        x="20.6"
        y="4"
        width="7"
        height="4"
        rx="2"
        fill="currentColor"
        transform="rotate(18 24 19)"
      />
    </svg>
  )
}

export function Logo({ className = '', tone = 'dark' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`h-9 w-9 ${tone === 'light' ? 'text-sol-400' : 'text-mate-700'}`} />
      <span className="leading-none">
        <span
          className={`block font-display text-lg font-black tracking-tight ${
            tone === 'light' ? 'text-crema-50' : 'text-mate-900'
          }`}
        >
          {site.name}
        </span>
        <span
          className={`block text-[0.62rem] font-semibold tracking-[0.3em] uppercase ${
            tone === 'light' ? 'text-mate-200' : 'text-mate-500'
          }`}
        >
          Mates & Yerbas
        </span>
      </span>
    </span>
  )
}
