import { yerbas } from '../data/products'
import { formatPrice } from '../lib/format'
import { waLink } from '../lib/whatsapp'
import { site } from '../data/site'
import { LeafIcon } from './Icons'
import { ProductArt } from './art/ProductArt'
import { Reveal } from './Reveal'

export function Yerbas() {
  return (
    <section id="yerbas" className="bg-crema-50 py-20 sm:py-24">
      <div className="container-page">
        <div className="grid items-end gap-6 sm:grid-cols-[1fr_auto]">
          <Reveal className="max-w-2xl">
            <span className="section-eyebrow">
              <LeafIcon className="h-3.5 w-3.5" />
              Yerbas
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight font-black text-mate-900 sm:text-5xl">
              Cuatro molidos, cuatro mates distintos
            </h2>
            <p className="mt-4 text-lg text-mate-700/80">
              Todas estacionadas naturalmente y fraccionadas en el local. Si no sabés cuál va con tu
              mate, te armamos una prueba de 250 g.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <a
              href={waLink(`¡Hola ${site.name}! Quiero probar las yerbas de 250 g. ¿Cómo sigo?`)}
              target="_blank"
              rel="noreferrer"
              className="btn-dark"
            >
              Probar las cuatro
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {yerbas.map((yerba, index) => (
            <Reveal key={yerba.id} delay={index * 90} className="h-full">
              <article className="card-surface flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1.5">
                <div
                  className="flex justify-center p-5"
                  style={{ background: `linear-gradient(160deg, ${yerba.bagColor}22, ${yerba.bagColor}08)` }}
                >
                  <ProductArt
                    variant="yerba"
                    colors={{ body: yerba.bagColor, detail: '#fdfbf6', accent: '#f0c45a' }}
                    className="h-36 w-36"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold tracking-[0.16em] text-mate-500 uppercase">
                    {yerba.origin}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-mate-900">{yerba.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mate-700/80">{yerba.notes}</p>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs font-medium text-mate-600">
                      <span>Suave</span>
                      <span>Intensa</span>
                    </div>
                    <div className="mt-2 flex gap-1.5" aria-label={`Intensidad ${yerba.intensity} de 5`}>
                      {Array.from({ length: 5 }).map((_, step) => (
                        <span
                          key={step}
                          className={`h-2 flex-1 rounded-full ${
                            step < yerba.intensity ? 'bg-mate-600' : 'bg-mate-100'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-auto pt-6 font-display text-xl font-black text-mate-900">
                    {formatPrice(yerba.price)}
                    <span className="ml-1 text-xs font-medium text-mate-700/60">/ kg</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
