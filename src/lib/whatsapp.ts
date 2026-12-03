import { site } from '../data/site'
import type { Product } from '../types'
import { formatPrice } from './format'

const base = `https://wa.me/${site.whatsapp}`

export const waLink = (message: string) => `${base}?text=${encodeURIComponent(message)}`

export const waGeneral = () =>
  waLink(`¡Hola ${site.name}! Estoy mirando la página y quiero hacer una consulta.`)

export const waProduct = (product: Product) =>
  waLink(
    `¡Hola ${site.name}! Me interesa el ${product.name} (${formatPrice(product.price)}). ¿Lo tenés disponible?`,
  )

export const waCombo = (name: string, price: number) =>
  waLink(`¡Hola ${site.name}! Quiero el ${name} (${formatPrice(price)}). ¿Cómo sigo la compra?`)

export const waSelection = (items: Product[]) => {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const list = items.map((item) => `• ${item.name} — ${formatPrice(item.price)}`).join('\n')
  return waLink(
    `¡Hola ${site.name}! Armé mi selección:\n\n${list}\n\nTotal aproximado: ${formatPrice(total)}\n\n¿Me confirmás disponibilidad?`,
  )
}
