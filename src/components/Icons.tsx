import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
} as const

export const WhatsAppIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.17-1.35a9.93 9.93 0 0 0 4.87 1.24h.01c5.5 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.04A9.88 9.88 0 0 0 12.04 2Zm0 18.17h-.01a8.27 8.27 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.24 8.24 0 0 1-1.26-4.4c0-4.56 3.71-8.27 8.27-8.27 2.21 0 4.29.86 5.85 2.43a8.21 8.21 0 0 1 2.42 5.85c0 4.57-3.71 8.25-8.28 8.25Zm4.54-6.18c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.12-.17.25-.64.81-.79.98-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23a7.4 7.4 0 0 1-1.37-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.86-.87 2.09s.9 2.43 1.02 2.6c.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
  </svg>
)

export const InstagramIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const MapPinIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M12 21s7-5.2 7-10.4A7 7 0 0 0 5 10.6C5 15.8 12 21 12 21Z" />
    <circle cx="12" cy="10.4" r="2.6" />
  </svg>
)

export const ClockIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 1.8" />
  </svg>
)

export const PhoneIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M6.2 3.5h3l1.5 3.8-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 3.8 1.5v3a1.9 1.9 0 0 1-2.1 1.9A15.8 15.8 0 0 1 4.3 5.6 1.9 1.9 0 0 1 6.2 3.5Z" />
  </svg>
)

export const HeartIcon = ({ filled = false, ...props }: IconProps & { filled?: boolean }) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} aria-hidden="true" {...props}>
    <path d="M12 20s-7-4.4-7-9.3A3.9 3.9 0 0 1 12 8.2a3.9 3.9 0 0 1 7 2.5c0 4.9-7 9.3-7 9.3Z" />
  </svg>
)

export const CheckIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
)

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M4.5 12h15m0 0-6-6m6 6-6 6" />
  </svg>
)

export const MenuIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const TruckIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M3 7h10v9H3zM13 10h4l3 3v3h-7" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </svg>
)

export const SparkleIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.8L12 18l-1.7-5.5L4.8 10.7 10.3 9z" />
    <path d="M18.5 4v2.6M17.2 5.3h2.6" />
  </svg>
)

export const CardIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18M6.5 14.5h3" />
  </svg>
)

export const LeafIcon = (props: IconProps) => (
  <svg {...base} aria-hidden="true" {...props}>
    <path d="M5 19c-1.5-6 2.5-12 14-13 .8 7.5-3 13-9.5 13.5-2 .2-3.4-.1-4.5-.5Z" />
    <path d="M5 19c2-4 5-7 9.5-9.5" />
  </svg>
)

export const StarIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
  </svg>
)
