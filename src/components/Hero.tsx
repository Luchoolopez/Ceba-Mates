import { useEffect, useState } from 'react'
import { categories, products } from '../data/products'
import { site } from '../data/site'
import { formatPrice } from '../lib/format'
import { waGeneral } from '../lib/whatsapp'
import type { CategoryId } from '../types'
import { ArrowRightIcon, StarIcon, WhatsAppIcon } from './Icons'
import { ProductArt } from './art/ProductArt'

const featuredIds = ['calabaza-forrado', 'imperial-alpaca', 'termo-1l', 'matera-lona']
const featured = featuredIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product) => product !== undefined)

interface HeroProps {
  onPickCategory: (category: CategoryId) => void
}

export function Hero({ onPickCategory }: HeroProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % featured.length)
    }, 4800)
    return () => window.clearInterval(timer)
  }, [paused])

  const current = featured[index]

  return (
    <section id="inicio" className="relative overflow-hidden bg-mate-900 pt-28 pb-0 text-crema-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(60% 55% at 78% 22%, rgba(47,122,88,0.55) 0%, transparent 65%), radial-gradient(45% 40% at 10% 85%, rgba(227,167,44,0.22) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #ffffff 0 1px, transparent 1px 14px)',
        }}
      />

      <div className="container-page relative grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-mate-100 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-sol-400" />
            Mates artesanales · {site.city.split(',')[0]}
          </span>

          <h1 className="mt-6 font-display text-[2.7rem] leading-[1.02] font-medium tracking-tight sm:text-6xl">
            Tu mate, listo para
            <span className="mt-1 block font-black text-sol-400">la primera cebada</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-mate-100/90">
            Elegí entre calabazas curadas a mano, imperiales de alpaca, bombillas, termos y yerba
            recién estacionada. Si te gusta alguno, escribinos y te lo reservamos.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#catalogo" className="btn-primary">
              Ver el catálogo
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a href="#combos" className="btn-ghost text-crema-50">
              Armar mi combo
            </a>
            <a
              href={waGeneral()}
              target="_blank"
              rel="noreferrer"
              className="btn text-crema-50 underline-offset-4 hover:underline"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 text-sol-400" />
              {site.phoneDisplay}
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-xs tracking-[0.16em] text-mate-200 uppercase">Curado incluido</dt>
              <dd className="font-display text-xl font-bold">en todos los mates</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.16em] text-mate-200 uppercase">Envíos</dt>
              <dd className="font-display text-xl font-bold">24/48 h a todo el país</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs tracking-[0.16em] text-mate-200 uppercase">
                <StarIcon className="h-3.5 w-3.5 text-sol-400" /> 4.9 / 5
              </dt>
              <dd className="font-display text-xl font-bold">+380 reseñas</dd>
            </div>
          </dl>
        </div>

        <div
          className="relative mx-auto w-full max-w-md"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative aspect-square">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-crema-50 to-crema-200" />
            <div className="absolute -inset-3 animate-spin-slow rounded-full border-2 border-dashed border-sol-400/45" />
            <div className="absolute inset-6 overflow-hidden rounded-full">
              {featured.map((product, position) => (
                <div
                  key={product.id}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                    position === index
                      ? 'translate-y-0 scale-100 opacity-100'
                      : 'pointer-events-none translate-y-6 scale-90 opacity-0'
                  }`}
                >
                  <ProductArt
                    variant={product.art}
                    colors={product.colors}
                    steam={product.category === 'mates'}
                    className="h-[86%] w-[86%] animate-float drop-shadow-[0_24px_30px_rgba(14,46,35,0.28)]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
            <div>
              <p className="text-xs tracking-[0.16em] text-mate-200 uppercase">Destacado</p>
              <p className="font-display text-lg font-bold">{current.name}</p>
              <p className="text-sm text-sol-300">{formatPrice(current.price)}</p>
            </div>
            <div className="flex gap-1.5" role="tablist" aria-label="Productos destacados">
              {featured.map((product, position) => (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={position === index}
                  aria-label={product.name}
                  onClick={() => setIndex(position)}
                  className={`h-2 rounded-full transition-all ${
                    position === index ? 'w-7 bg-sol-400' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page relative pb-14">
        <p className="text-xs font-semibold tracking-[0.2em] text-mate-200 uppercase">
          Elegí por categoría
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onPickCategory(category.id)}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 transition-all hover:-translate-y-1 hover:border-sol-400/60 hover:bg-white/10"
            >
              <ProductArt
                variant={category.art}
                colors={{ body: '#dcebdf', detail: '#f0c45a', accent: '#ffffff' }}
                className="h-12 w-12 transition-transform group-hover:scale-110"
              />
              <span className="text-sm font-medium text-crema-100">{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-white/10 bg-mate-950/60 py-3">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, loop) => (
            <div key={loop} className="flex gap-10">
              {[
                'Curado artesanal incluido',
                'Grabado láser sin cargo',
                '3 cuotas sin interés',
                'Envíos a todo el país',
                'Retiro en el local',
                'Yerba estacionada 18 meses',
              ].map((text) => (
                <span
                  key={`${loop}-${text}`}
                  className="flex items-center gap-3 text-sm font-medium tracking-wide text-mate-100"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sol-400" />
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
