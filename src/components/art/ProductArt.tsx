
import type { ArtVariant } from '../../types'

export interface ArtColors {
  body: string
  detail: string
  accent: string
}

interface ProductArtProps {
  variant: ArtVariant
  colors: ArtColors
  className?: string
  steam?: boolean
}

const gourdPaths: Record<string, string> = {
  calabaza: 'M68 78 C56 100 54 130 66 150 C76 167 124 167 134 150 C146 130 144 100 132 78 Z',
  imperial: 'M64 80 C54 104 58 138 70 152 C80 166 120 166 130 152 C142 138 146 104 136 80 Z',
  camionero: 'M74 80 L70 142 C70 159 83 167 100 167 C117 167 130 159 130 142 L126 80 Z',
  torpedo: 'M80 78 C71 104 74 141 84 158 C90 168 110 168 116 158 C126 141 129 104 120 78 Z',
  madera: 'M72 80 C65 108 68 143 78 157 C86 167 114 167 122 157 C132 143 135 108 128 80 Z',
}

const rimSize: Record<string, { rx: number; ry: number }> = {
  calabaza: { rx: 33, ry: 10 },
  imperial: { rx: 38, ry: 11.5 },
  camionero: { rx: 27, ry: 8.5 },
  torpedo: { rx: 21, ry: 7 },
  madera: { rx: 29, ry: 9 },
}

function Steam({ color }: { color: string }) {
  return (
    <g stroke={color} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.75">
      <path d="M86 58c-5-7 5-10 0-17" className="animate-steam" style={{ animationDelay: '0s' }} />
      <path d="M100 52c-5-8 5-11 0-18" className="animate-steam" style={{ animationDelay: '1.4s' }} />
      <path d="M114 58c-5-7 5-10 0-17" className="animate-steam" style={{ animationDelay: '2.6s' }} />
    </g>
  )
}

function Bombilla({ colors }: { colors: ArtColors }) {
  return (
    <g transform="rotate(17 100 92)">
      <rect x="96" y="20" width="8.5" height="76" rx="4.2" fill={colors.accent} />
      <rect x="96" y="20" width="3.4" height="76" fill="#ffffff" opacity="0.35" />
      <rect x="90" y="12" width="21" height="13" rx="6.5" fill={colors.accent} />
      <rect x="94.5" y="52" width="11.5" height="6" rx="3" fill="#000000" opacity="0.18" />
    </g>
  )
}

function Gourd({ variant, colors, steam }: { variant: string; colors: ArtColors; steam?: boolean }) {
  const rim = rimSize[variant] ?? rimSize.calabaza
  const isWood = variant === 'madera' || variant === 'torpedo'

  return (
    <>
      <path d={gourdPaths[variant] ?? gourdPaths.calabaza} fill={colors.body} />
      <path
        d={gourdPaths[variant] ?? gourdPaths.calabaza}
        fill="url(#cm-shade)"
        style={{ mixBlendMode: 'multiply' }}
        opacity="0.45"
      />
      <ellipse
        cx="82"
        cy="118"
        rx="8.5"
        ry="26"
        fill="#ffffff"
        opacity="0.16"
        transform="rotate(-10 82 118)"
      />

      {isWood ? (
        <g stroke={colors.detail} strokeWidth="1.6" opacity="0.5" fill="none">
          <path d="M86 92c-4 22-3 44 2 62" />
          <path d="M100 90c-3 24-2 46 1 64" />
          <path d="M113 94c3 22 2 42-1 58" />
        </g>
      ) : (
        <path
          d="M64 118c12 7 24 10 36 10s24-3 36-10"
          stroke={colors.detail}
          strokeWidth="6"
          fill="none"
          opacity="0.9"
          strokeLinecap="round"
        />
      )}

      {variant === 'imperial' && (
        <ellipse cx="100" cy="163" rx="27" ry="8" fill={colors.detail} opacity="0.95" />
      )}

      <ellipse cx="100" cy="78" rx={rim.rx} ry={rim.ry} fill={colors.detail} />
      <ellipse cx="100" cy="78" rx={rim.rx} ry={rim.ry} fill="url(#cm-metal)" opacity="0.5" />
      <ellipse cx="100" cy="79.5" rx={rim.rx - 6.5} ry={rim.ry - 3.2} fill="#5f7c33" />
      <ellipse cx="94" cy="78.5" rx={(rim.rx - 6.5) * 0.45} ry={(rim.ry - 3.2) * 0.5} fill="#80a046" />
      <Bombilla colors={colors} />
      {steam && <Steam color={colors.detail} />}
    </>
  )
}

function Termo({ colors }: { colors: ArtColors }) {
  return (
    <>
      <rect x="66" y="50" width="68" height="122" rx="22" fill={colors.body} />
      <rect x="66" y="50" width="68" height="122" rx="22" fill="url(#cm-shade)" opacity="0.4" />
      <rect x="76" y="62" width="11" height="96" rx="5.5" fill="#ffffff" opacity="0.18" />
      <rect x="66" y="98" width="68" height="20" fill={colors.detail} opacity="0.9" />
      <rect x="78" y="24" width="44" height="30" rx="13" fill={colors.detail} />
      <rect x="86" y="14" width="28" height="13" rx="6.5" fill={colors.accent} />
      <path d="M124 32c14 4 14 16 0 20" stroke={colors.detail} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M62 40c-9 3-9 12 0 15" stroke={colors.accent} strokeWidth="6" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="166" rx="30" ry="6" fill="#000000" opacity="0.14" />
    </>
  )
}

function YerbaPack({ colors }: { colors: ArtColors }) {
  return (
    <>
      <path d="M56 56h88v108a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8z" fill={colors.body} />
      <path d="M56 56h88v108a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8z" fill="url(#cm-shade)" opacity="0.4" />
      <path d="M52 38h96l-7 20H59z" fill={colors.body} />
      <path d="M52 38h96l-7 20H59z" fill="#000000" opacity="0.22" />
      <rect x="66" y="62" width="10" height="100" fill="#ffffff" opacity="0.14" />
      <rect x="56" y="78" width="88" height="7" fill={colors.accent} opacity="0.85" />
      <ellipse cx="100" cy="128" rx="34" ry="30" fill="#fdfbf6" opacity="0.95" />
      <path
        d="M86 140c-3-14 6-26 26-29 1 16-7 26-18 28-3 1-6 1-8 1z"
        fill={colors.body}
      />
      <path d="M86 140c4-9 11-16 20-21" stroke="#fdfbf6" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <text
        x="100"
        y="112"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill={colors.body}
        fontFamily="Outfit, sans-serif"
      >
        1 KG
      </text>
      <ellipse cx="100" cy="176" rx="40" ry="6" fill="#000000" opacity="0.12" />
    </>
  )
}

function BombillaSola({ colors }: { colors: ArtColors }) {
  return (
    <g transform="rotate(-26 100 100)">
      <rect x="93" y="20" width="14" height="128" rx="7" fill={colors.body} />
      <rect x="93" y="20" width="5" height="128" fill="#ffffff" opacity="0.4" />
      <rect x="85" y="12" width="30" height="18" rx="9" fill={colors.detail} />
      <rect x="90" y="74" width="20" height="9" rx="4.5" fill={colors.accent} />
      <path d="M93 142c0 16 5 26 7 26s7-10 7-26z" fill={colors.detail} />
      <ellipse cx="100" cy="158" rx="12" ry="14" fill={colors.body} />
      <g fill="#000000" opacity="0.35">
        <circle cx="96" cy="154" r="1.7" />
        <circle cx="104" cy="154" r="1.7" />
        <circle cx="100" cy="160" r="1.7" />
        <circle cx="94" cy="162" r="1.7" />
        <circle cx="106" cy="162" r="1.7" />
      </g>
    </g>
  )
}

function Matera({ colors }: { colors: ArtColors }) {
  return (
    <>
      <path
        d="M62 84c0-34 76-34 76 0"
        stroke={colors.detail}
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M48 84h104a10 10 0 0 1 10 10v58a14 14 0 0 1-14 14H52a14 14 0 0 1-14-14V94a10 10 0 0 1 10-10z"
        fill={colors.body}
      />
      <path
        d="M48 84h104a10 10 0 0 1 10 10v58a14 14 0 0 1-14 14H52a14 14 0 0 1-14-14V94a10 10 0 0 1 10-10z"
        fill="url(#cm-shade)"
        opacity="0.4"
      />
      <path d="M38 84h124v24a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8z" fill={colors.detail} />
      <rect x="90" y="106" width="20" height="16" rx="4" fill={colors.accent} />
      <rect x="56" y="130" width="34" height="26" rx="7" fill="#000000" opacity="0.16" />
      <rect x="110" y="130" width="34" height="26" rx="7" fill="#000000" opacity="0.16" />
      <ellipse cx="100" cy="170" rx="54" ry="6" fill="#000000" opacity="0.12" />
    </>
  )
}

/** Gradientes compartidos: se montan una sola vez en el documento. */
export function ArtDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <linearGradient id="cm-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="cm-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ProductArt({ variant, colors, className, steam }: ProductArtProps) {
  const content = (() => {
    switch (variant) {
      case 'termo':
        return <Termo colors={colors} />
      case 'yerba':
        return <YerbaPack colors={colors} />
      case 'bombilla':
        return <BombillaSola colors={colors} />
      case 'matera':
        return <Matera colors={colors} />
      default:
        return <Gourd variant={variant} colors={colors} steam={steam} />
    }
  })()

  return (
    <svg viewBox="0 0 200 200" className={className} role="presentation" aria-hidden="true">
      <ellipse cx="100" cy="180" rx="46" ry="7" fill="#0e2e23" opacity="0.16" />
      {content}
    </svg>
  )
}
