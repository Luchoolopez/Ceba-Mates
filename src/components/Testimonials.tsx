import { StarIcon } from './Icons'
import { Reveal } from './Reveal'

const testimonials = [
  {
    name: 'Caro M.',
    place: 'Bahía Blanca',
    text: 'Me llevé el imperial con el nombre de mi viejo grabado. Lo cebó el mismo día y no lo largó más.',
    initials: 'CM',
  },
  {
    name: 'Nacho R.',
    place: 'Punta Alta',
    text: 'Pedí el combo ruta un martes y el jueves ya estaba acá. El termo mantiene el agua toda la mañana.',
    initials: 'NR',
  },
  {
    name: 'Flor y Seba',
    place: 'Monte Hermoso',
    text: 'Fuimos sin idea y nos explicaron todo: curado, molienda, temperatura. Salimos con mate, yerba y matera.',
    initials: 'FS',
  },
]

export function Testimonials() {
  return (
    <section className="bg-crema-50 py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="section-eyebrow">Los que ya cebaron</span>
          <h2 className="mt-4 font-display text-4xl leading-tight font-black text-mate-900 sm:text-5xl">
            380 reseñas y contando
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 110} className="h-full">
              <figure className="card-surface flex h-full flex-col p-7">
                <div className="flex gap-0.5 text-sol-500">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <StarIcon key={star} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-display text-lg leading-relaxed text-mate-800">
                  “{item.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-mate-900/8 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-mate-900 text-sm font-bold text-sol-400">
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-mate-900">{item.name}</span>
                    <span className="block text-xs text-mate-700/60">{item.place}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
