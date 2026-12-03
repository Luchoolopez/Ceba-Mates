import { ProductArt } from './art/ProductArt'
import { Reveal } from './Reveal'

const steps = [
  {
    step: '01',
    title: 'Llenalo hasta tres cuartos',
    text: 'Tapá la boca con la mano, dalo vuelta y sacudí para que el polvo quede arriba.',
  },
  {
    step: '02',
    title: 'Inclinalo y hacé la montañita',
    text: 'Dejá la yerba de costado: de un lado seca, del otro el hueco donde va el agua.',
  },
  {
    step: '03',
    title: 'Agua tibia primero',
    text: 'Mojá el hueco y esperá un minuto. La yerba se hincha y no se lava enseguida.',
  },
  {
    step: '04',
    title: 'Bombilla y a cebar',
    text: 'Entrá con la bombilla tapada con el dedo, sin revolver. Agua a 75–80 °C, nunca hirviendo.',
  },
]

export function Ritual() {
  return (
    <section className="relative overflow-hidden bg-crema-200/50 py-20 sm:py-24">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <span className="section-eyebrow">El ritual</span>
          <h2 className="mt-4 font-display text-4xl leading-tight font-black text-mate-900 sm:text-5xl">
            Cómo cebar un mate que dure toda la tarde
          </h2>
          <p className="mt-4 text-lg text-mate-700/80">
            Cuatro pasos que repetimos cada vez que alguien se lleva su primer mate. Si querés, te
            lo cebamos en el local antes de que decidas.
          </p>

          <div className="relative mt-10 hidden justify-center lg:flex">
            <div className="absolute inset-x-10 bottom-4 h-40 rounded-full bg-mate-900/5 blur-2xl" />
            <ProductArt
              variant="calabaza"
              colors={{ body: '#8B5A2B', detail: '#C98B4B', accent: '#D9DEE3' }}
              steam
              className="relative h-64 w-64 animate-float"
            />
          </div>
        </Reveal>

        <ol className="space-y-4">
          {steps.map((item, index) => (
            <Reveal key={item.step} delay={index * 100} as="li">
              <div className="group flex gap-5 rounded-3xl border border-mate-900/8 bg-white/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-sol-400/60 hover:bg-white">
                <span className="font-display text-3xl font-black text-mate-200 transition-colors group-hover:text-sol-400">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-mate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mate-700/80">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
