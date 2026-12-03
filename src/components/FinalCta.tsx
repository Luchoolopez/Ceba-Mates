import { site } from '../data/site'
import { waGeneral } from '../lib/whatsapp'
import { ArrowRightIcon, WhatsAppIcon } from './Icons'
import { ProductArt } from './art/ProductArt'
import { Reveal } from './Reveal'

export function FinalCta() {
  return (
    <section className="bg-crema-50 pb-20 sm:pb-24">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-mate-900 px-8 py-14 text-crema-50 sm:px-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(45% 70% at 90% 50%, rgba(227,167,44,0.3) 0%, transparent 70%)',
              }}
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_0.6fr]">
              <div>
                <h2 className="font-display text-4xl leading-tight font-black sm:text-5xl">
                  ¿Te armamos el mate ideal?
                </h2>
                <p className="mt-4 max-w-xl text-lg text-mate-100/85">
                  Contanos cómo lo tomás —amargo, dulce, solo o en ronda— y te recomendamos el mate,
                  la bombilla y la yerba que mejor van con eso. Sin vueltas y por WhatsApp.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={waGeneral()} target="_blank" rel="noreferrer" className="btn-primary">
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    Escribinos ahora
                  </a>
                  <a href="#catalogo" className="btn-ghost text-crema-50">
                    Seguir mirando
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-5 text-sm text-mate-200/70">{site.shipping}</p>
              </div>

              <div className="hidden justify-center lg:flex">
                <ProductArt
                  variant="imperial"
                  colors={{ body: '#6B4423', detail: '#E6EAEE', accent: '#F0C45A' }}
                  steam
                  className="h-56 w-56 animate-float"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
