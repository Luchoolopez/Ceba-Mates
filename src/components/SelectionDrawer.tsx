import { useEffect } from 'react'
import { formatPrice } from '../lib/format'
import { waSelection } from '../lib/whatsapp'
import type { SelectionApi } from '../hooks/useSelection'
import { ArrowRightIcon, CloseIcon, HeartIcon, WhatsAppIcon } from './Icons'
import { ProductArt } from './art/ProductArt'

interface SelectionDrawerProps {
  open: boolean
  onClose: () => void
  selection: SelectionApi
}

export function SelectionDrawer({ open, onClose, selection }: SelectionDrawerProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const { items, total, remove, clear } = selection

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Cerrar mi selección"
        onClick={onClose}
        className={`absolute inset-0 bg-mate-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal={open}
        aria-label="Mi selección"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-crema-50 shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-mate-900/10 px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-black text-mate-900">Mi selección</h2>
            <p className="text-sm text-mate-700/70">
              {items.length === 0
                ? 'Todavía no guardaste nada'
                : `${items.length} producto${items.length === 1 ? '' : 's'} guardado${
                    items.length === 1 ? '' : 's'
                  }`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="grid h-10 w-10 place-items-center rounded-full border border-mate-900/10 text-mate-700 transition-colors hover:bg-mate-100"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-mate-100 text-mate-400">
                <HeartIcon className="h-7 w-7" />
              </span>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-mate-700/75">
                Tocá el corazón en los productos que te gusten y después nos mandás la consulta toda
                junta por WhatsApp.
              </p>
              <button type="button" onClick={onClose} className="btn-dark mt-6">
                Ver el catálogo
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-4 rounded-2xl border border-mate-900/8 bg-white p-3"
                >
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-crema-100">
                    <ProductArt variant={product.art} colors={product.colors} className="h-14 w-14" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-mate-900">
                      {product.name}
                    </span>
                    <span className="block text-sm text-mate-700/70">
                      {formatPrice(product.price)}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(product.id)}
                    aria-label={`Quitar ${product.name}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-mate-400 transition-colors hover:bg-mate-100 hover:text-mate-800"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-mate-900/10 bg-white px-6 py-5">
            <div className="flex items-end justify-between">
              <span className="text-sm text-mate-700/70">Total aproximado</span>
              <span className="font-display text-2xl font-black text-mate-900">
                {formatPrice(total)}
              </span>
            </div>
            <a
              href={waSelection(items)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-4 w-full"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              Enviar consulta por WhatsApp
            </a>
            <button
              type="button"
              onClick={clear}
              className="mt-3 w-full text-sm font-medium text-mate-700/60 underline-offset-4 hover:text-mate-900 hover:underline"
            >
              Vaciar selección
            </button>
          </footer>
        )}
      </aside>
    </div>
  )
}
