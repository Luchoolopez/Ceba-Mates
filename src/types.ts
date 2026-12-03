export type ArtVariant =
  | 'calabaza'
  | 'imperial'
  | 'camionero'
  | 'torpedo'
  | 'madera'
  | 'bombilla'
  | 'termo'
  | 'yerba'
  | 'matera'

export type CategoryId = 'mates' | 'bombillas' | 'termos' | 'yerbas' | 'materas'

export interface Category {
  id: CategoryId
  label: string
  art: ArtVariant
}

export interface Product {
  id: string
  name: string
  tagline: string
  category: CategoryId
  price: number
  oldPrice?: number
  badge?: string
  art: ArtVariant
  colors: {
    body: string
    detail: string
    accent: string
  }
  specs: string[]
}

export interface Combo {
  id: string
  name: string
  description: string
  price: number
  oldPrice: number
  items: string[]
  featured?: boolean
}

export interface Yerba {
  id: string
  name: string
  origin: string
  notes: string
  intensity: number
  price: number
  bagColor: string
}
