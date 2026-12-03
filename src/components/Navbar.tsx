import { useEffect, useState } from 'react'
import { navLinks, site } from '../data/site'
import { waGeneral } from '../lib/whatsapp'
import { ArrowRightIcon, CloseIcon, HeartIcon, MenuIcon, WhatsAppIcon } from './Icons'
import { Logo } from './Logo'

interface NavbarProps {
  selectionCount: number
  onOpenSelection: () => void
}

export function Navbar({ selectionCount, onOpenSelection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-crema-50/95 shadow-[0_10px_30px_-24px_rgba(14,46,35,0.9)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <a href="#inicio" aria-label={`${site.name}, inicio`} onClick={() => setOpen(false)}>
          <Logo tone={solid ? 'dark' : 'light'} />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                solid
                  ? 'text-mate-700 hover:bg-mate-100 hover:text-mate-900'
                  : 'text-crema-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSelection}
            aria-label={
              selectionCount > 0
                ? `Mi selección, ${selectionCount} producto${selectionCount === 1 ? '' : 's'}`
                : 'Mi selección, vacía'
            }
            className={`relative grid h-11 w-11 place-items-center rounded-full border transition-colors ${
              solid
                ? 'border-mate-900/15 text-mate-700 hover:bg-mate-100'
                : 'border-white/25 text-crema-50 hover:bg-white/10'
            }`}
          >
            <HeartIcon className="h-5 w-5" filled={selectionCount > 0} />
            {selectionCount > 0 && (
              <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-sol-400 px-1 text-[0.68rem] font-bold text-mate-950">
                {selectionCount}
              </span>
            )}
          </button>

          <a
            href={waGeneral()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary hidden sm:inline-flex"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
              solid
                ? 'border-mate-900/15 text-mate-700 hover:bg-mate-100'
                : 'border-white/25 text-crema-50 hover:bg-white/10'
            }`}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="container-page pb-6">
            <nav className="card-surface flex flex-col gap-1 p-4" aria-label="Menú móvil">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-mate-800 transition-colors hover:bg-mate-50"
                >
                  {link.label}
                  <ArrowRightIcon className="h-4 w-4 text-mate-300" />
                </a>
              ))}
              <a
                href={waGeneral()}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                Escribinos por WhatsApp
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
