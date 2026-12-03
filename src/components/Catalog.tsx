import { useMemo, useState } from 'react'
import { categories, products } from '../data/products'
import type { CategoryId } from '../types'
import { ProductCard } from './ProductCard'
import { Reveal } from './Reveal'

type Filter = CategoryId | 'todos'

interface CatalogProps {
  filter: Filter
  onFilterChange: (filter: Filter) => void
  isSelected: (id: string) => boolean
  onToggle: (id: string) => void
}

const SORTS = [
  { id: 'destacados', label: 'Destacados' },
  { id: 'menor', label: 'Menor precio' },
  { id: 'mayor', label: 'Mayor precio' },
] as const

export function Catalog({ filter, onFilterChange, isSelected, onToggle }: CatalogProps) {
  const [sort, setSort] = useState<(typeof SORTS)[number]['id']>('destacados')

  const visible = useMemo(() => {
    const list = filter === 'todos' ? products : products.filter((item) => item.category === filter)
    if (sort === 'menor') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'mayor') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [filter, sort])

  return (
    <section id="catalogo" className="bg-crema-100/60 py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="section-eyebrow">El catálogo</span>
          <h2 className="mt-4 font-display text-4xl leading-tight font-black text-mate-900 sm:text-5xl">
            Todo lo que entra en la matera
          </h2>
          <p className="mt-4 text-lg text-mate-700/80">
            Lo que ves acá está en el local. Guardá los que te gusten en tu selección y mandanos la
            consulta junta por WhatsApp.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
            <button
              type="button"
              onClick={() => onFilterChange('todos')}
              className={`chip ${
                filter === 'todos'
                  ? 'border-mate-900 bg-mate-900 text-crema-50'
                  : 'border-mate-900/15 bg-white text-mate-700 hover:border-mate-400'
              }`}
            >
              Todos
              <span className="text-xs opacity-60">{products.length}</span>
            </button>
            {categories.map((category) => {
              const count = products.filter((item) => item.category === category.id).length
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onFilterChange(category.id)}
                  className={`chip ${
                    filter === category.id
                      ? 'border-mate-900 bg-mate-900 text-crema-50'
                      : 'border-mate-900/15 bg-white text-mate-700 hover:border-mate-400'
                  }`}
                >
                  {category.label}
                  <span className="text-xs opacity-60">{count}</span>
                </button>
              )
            })}
          </div>

          <label className="flex items-center gap-2 text-sm text-mate-700">
            <span className="hidden sm:inline">Ordenar por</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as (typeof SORTS)[number]['id'])}
              className="rounded-full border border-mate-900/15 bg-white px-4 py-2 text-sm font-medium text-mate-800"
            >
              {SORTS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={(index % 3) * 100} className="h-full">
              <ProductCard
                product={product}
                selected={isSelected(product.id)}
                onToggle={onToggle}
              />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-mate-700/70">
            Todavía no cargamos productos de esta categoría. Escribinos y te contamos qué tenemos.
          </p>
        )}
      </div>
    </section>
  )
}
