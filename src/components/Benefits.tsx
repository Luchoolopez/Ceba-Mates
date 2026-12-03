import { CardIcon, LeafIcon, SparkleIcon, TruckIcon } from './Icons'
import { Reveal } from './Reveal'

const benefits = [
  {
    icon: LeafIcon,
    title: 'Curado artesanal',
    text: 'Cada mate sale curado y probado. Llega listo para la primera cebada.',
  },
  {
    icon: SparkleIcon,
    title: 'Grabado láser',
    text: 'Un nombre, una fecha o el escudo de tu club. Sin cargo en mates de madera y alpaca.',
  },
  {
    icon: TruckIcon,
    title: 'Envíos 24/48 h',
    text: 'A todo el país con seguimiento. Retiro en el local sin cargo el mismo día.',
  },
  {
    icon: CardIcon,
    title: '3 cuotas sin interés',
    text: 'Con todas las tarjetas, transferencia o efectivo con descuento.',
  },
]

export function Benefits() {
  return (
    <section className="bg-crema-50 py-16 sm:py-20">
      <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <Reveal key={benefit.title} delay={index * 90}>
            <article className="card-surface h-full p-6 transition-transform duration-300 hover:-translate-y-1">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mate-900 text-sol-400">
                <benefit.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-mate-900">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mate-700/80">{benefit.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
