import { combos } from '../data/products'
import { formatPrice } from '../lib/format'
import { waCombo } from '../lib/whatsapp'
import { ArrowRightIcon, CheckIcon } from './Icons'
import { Reveal } from './Reveal'

export function Combos() {
  return (
    <section id="combos" className="relative overflow-hidden bg-mate-900 py-20 text-crema-50 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(50% 50% at 85% 10%, rgba(227,167,44,0.22) 0%, transparent 70%), radial-gradient(55% 45% at 5% 95%, rgba(47,122,88,0.45) 0%, transparent 70%)',
        }}
      />

      <div className="container-page relative">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-sol-300 uppercase">
            Combos
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight font-black sm:text-5xl">
            Armados para que no te falte nada
          </h2>
          <p className="mt-4 text-lg text-mate-100/85">
            Elegimos las combinaciones que más se llevan. Se pueden cambiar piezas: decinos qué
            querías y lo rearmamos.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {combos.map((combo, index) => (
            <Reveal key={combo.id} delay={index * 110} className="h-full">
              <article
                className={`flex h-full flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5 ${
                  combo.featured
                    ? 'bg-crema-50 text-mate-900 shadow-2xl shadow-black/30 ring-2 ring-sol-400'
                    : 'border border-white/12 bg-white/5 backdrop-blur-sm'
                }`}
              >
                {combo.featured && (
                  <span className="mb-4 self-start rounded-full bg-sol-400 px-3 py-1 text-[0.68rem] font-bold tracking-wider text-mate-950 uppercase">
                    El más elegido
                  </span>
                )}
                <h3 className="font-display text-2xl font-black">{combo.name}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    combo.featured ? 'text-mate-700/80' : 'text-mate-100/80'
                  }`}
                >
                  {combo.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {combo.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckIcon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          combo.featured ? 'text-mate-500' : 'text-sol-400'
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <div className="flex items-end gap-2">
                    <span className="font-display text-3xl font-black">{formatPrice(combo.price)}</span>
                    <span
                      className={`pb-1.5 text-sm line-through ${
                        combo.featured ? 'text-mate-700/45' : 'text-mate-100/45'
                      }`}
                    >
                      {formatPrice(combo.oldPrice)}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs ${
                      combo.featured ? 'text-mate-600' : 'text-sol-300'
                    }`}
                  >
                    Ahorrás {formatPrice(combo.oldPrice - combo.price)}
                  </p>

                  <a
                    href={waCombo(combo.name, combo.price)}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-5 w-full ${combo.featured ? 'btn-dark' : 'btn-primary'}`}
                  >
                    Lo quiero
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
