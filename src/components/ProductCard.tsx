import { formatPrice, installment } from '../lib/format'
import { waProduct } from '../lib/whatsapp'
import type { Product } from '../types'
import { CheckIcon, HeartIcon, WhatsAppIcon } from './Icons'
import { ProductArt } from './art/ProductArt'

interface ProductCardProps {
  product: Product
  selected: boolean
  onToggle: (id: string) => void
}

export function ProductCard({ product, selected, onToggle }: ProductCardProps) {
  return (
    <article className="group card-surface flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-30px_rgba(14,46,35,0.7)]">
      <div className="relative bg-gradient-to-br from-crema-100 to-crema-200 p-6">
        {product.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-mate-900 px-3 py-1 text-[0.68rem] font-bold tracking-wider text-sol-400 uppercase">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggle(product.id)}
          aria-pressed={selected}
          aria-label={
            selected ? `Quitar ${product.name} de mi selección` : `Agregar ${product.name} a mi selección`
          }
          className={`absolute top-3.5 right-3.5 grid h-10 w-10 place-items-center rounded-full border transition-all ${
            selected
              ? 'border-transparent bg-mate-900 text-sol-400'
              : 'border-mate-900/10 bg-white/80 text-mate-500 hover:text-mate-900'
          }`}
        >
          <HeartIcon className="h-5 w-5" filled={selected} />
        </button>

        <ProductArt
          variant={product.art}
          colors={product.colors}
          className="mx-auto h-44 w-44 transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-tight font-bold text-mate-900">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mate-700/80">{product.tagline}</p>

        <ul className="mt-4 space-y-1.5">
          {product.specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2 text-sm text-mate-700/75">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-mate-400" />
              {spec}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex items-end gap-2">
            <span className="font-display text-2xl font-black text-mate-900">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="pb-1 text-sm text-mate-700/50 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-mate-700/60">
            3 cuotas sin interés de {installment(product.price)}
          </p>

          <div className="mt-4 flex gap-2">
            <a
              href={waProduct(product)}
              target="_blank"
              rel="noreferrer"
              className="btn-dark flex-1 px-4 py-2.5 text-[0.84rem]"
            >
              <WhatsAppIcon className="h-4 w-4 text-sol-400" />
              Consultar
            </a>
            <button
              type="button"
              onClick={() => onToggle(product.id)}
              className={`btn px-4 py-2.5 text-[0.84rem] ${
                selected
                  ? 'bg-mate-100 text-mate-800'
                  : 'border border-mate-900/15 text-mate-800 hover:bg-mate-50'
              }`}
            >
              {selected ? 'Agregado' : 'Agregar'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
