import { site } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { ArrowRightIcon, ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons'
import { Reveal } from './Reveal'

function MapaDecorativo() {
  return (
    <svg viewBox="0 0 400 320" className="h-full w-full" role="presentation" aria-hidden="true">
      <rect width="400" height="320" fill="#e8ecdf" />
      <g stroke="#ffffff" strokeWidth="14" strokeLinecap="square">
        <path d="M-10 90h420M-10 215h420M90 -10v340M265 -10v340" />
      </g>
      <g stroke="#d6dcc8" strokeWidth="4">
        <path d="M-10 150h420M175 -10v340M340 -10v340" />
      </g>
      <g fill="#dfe5d2">
        <rect x="104" y="104" width="56" height="44" rx="4" />
        <rect x="190" y="104" width="60" height="44" rx="4" />
        <rect x="104" y="162" width="56" height="40" rx="4" />
        <rect x="280" y="104" width="46" height="44" rx="4" />
        <rect x="280" y="162" width="46" height="40" rx="4" />
      </g>
      <rect x="190" y="162" width="60" height="40" rx="4" fill="#cfe0d2" />
      <circle cx="220" cy="182" r="30" fill="#2f7a58" opacity="0.14" />
      <circle cx="220" cy="182" r="18" fill="#2f7a58" opacity="0.2" />
      <g transform="translate(220 182)">
        <path
          d="M0 14c0-9 10-12 10-21A10 10 0 0 0-10-7c0 9 10 12 10 21z"
          fill="#0e2e23"
          transform="translate(0 -12)"
        />
        <circle cx="0" cy="-19" r="4.2" fill="#f0c45a" />
      </g>
      <text x="24" y="80" fontSize="12" fill="#8a9480" fontFamily="Outfit, sans-serif">
        Av. Colón
      </text>
      <text x="300" y="300" fontSize="12" fill="#8a9480" fontFamily="Outfit, sans-serif">
        Galería Sur
      </text>
    </svg>
  )
}

export function Store() {
  return (
    <section id="local" className="bg-crema-100/60 py-20 sm:py-24">
      <div className="container-page">
        <div className="card-surface grid overflow-hidden lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="order-2 p-8 sm:p-12 lg:order-1">
            <span className="section-eyebrow">El local</span>
            <h2 className="mt-4 font-display text-4xl leading-tight font-black text-mate-900">
              Vení a probarlo antes de llevarlo
            </h2>
            <p className="mt-4 text-mate-700/80">
              Te cebamos un mate, te mostramos las bombillas y te contamos cómo curar el tuyo. Si ya
              sabés lo que querés, te lo dejamos listo para retirar.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-mate-800 transition-colors hover:text-mate-600"
              >
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-mate-500" />
                <span>
                  <span className="block font-semibold">{site.address}</span>
                  <span className="block text-sm text-mate-700/70">{site.city}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-mate-600 underline underline-offset-4">
                    Cómo llegar
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-mate-500" />
                <dl className="w-full max-w-sm space-y-1 text-sm">
                  {site.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4">
                      <dt className="font-medium text-mate-800">{row.days}</dt>
                      <dd className="text-mate-700/70">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`tel:+${site.whatsapp}`}
                  className="flex items-center gap-2 text-mate-800 transition-colors hover:text-mate-600"
                >
                  <PhoneIcon className="h-5 w-5 text-mate-500" />
                  <span className="font-semibold">{site.phoneDisplay}</span>
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-mate-800 transition-colors hover:text-mate-600"
                >
                  <InstagramIcon className="h-5 w-5 text-mate-500" />
                  <span className="font-semibold">@{site.instagram}</span>
                </a>
              </div>
            </div>

            <a
              href={waLink(
                `¡Hola ${site.name}! ¿Están abiertos ahora? Quiero pasar por el local.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-9"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              Consultar disponibilidad
            </a>
          </Reveal>

          <div className="relative order-1 min-h-64 lg:order-2">
            <MapaDecorativo />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-mate-800 shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-0.5"
            >
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
