import { navLinks, site } from '../data/site'
import { waGeneral } from '../lib/whatsapp'
import { InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons'
import { Logo } from './Logo'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-mate-950 pt-14 pb-10 text-crema-100">
      <div className="container-page">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mate-200/80">
              {site.claim}. Mates, bombillas, termos, materas y yerba seleccionada. Atendido por
              gente que ceba todos los días.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={waGeneral()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-sol-400 hover:text-sol-400"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-sol-400 hover:text-sol-400"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={`tel:+${site.whatsapp}`}
                aria-label="Teléfono"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-sol-400 hover:text-sol-400"
              >
                <PhoneIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Secciones">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-sol-400 uppercase">Secciones</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-mate-200/80 transition-colors hover:text-crema-50">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-sol-400 uppercase">
              Dónde estamos
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-mate-200/80">
              <li className="flex gap-2.5">
                <MapPinIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-mate-300" />
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-crema-50">
                  {site.address}
                  <br />
                  {site.city}
                </a>
              </li>
              {site.hours.map((row) => (
                <li key={row.days}>
                  <span className="font-medium text-crema-100">{row.days}:</span> {row.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-xs text-mate-200/55 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p>Precios en pesos argentinos. Imágenes ilustrativas.</p>
        </div>
      </div>
    </footer>
  )
}
