import { useCallback, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import type { Product } from '../types'

const STORAGE_KEY = 'ceba-mates:seleccion'

const readStorage = (): string[] => {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function useSelection() {
  const [ids, setIds] = useState<string[]>(readStorage)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      /* el usuario puede tener el almacenamiento bloqueado */
    }
  }, [ids])

  const toggle = useCallback((id: string) => {
    setIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }, [])

  const remove = useCallback((id: string) => {
    setIds((current) => current.filter((item) => item !== id))
  }, [])

  const clear = useCallback(() => setIds([]), [])

  const items = useMemo(
    () =>
      ids
        .map((id) => products.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product)),
    [ids],
  )

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items])

  return { ids, items, total, toggle, remove, clear, has: (id: string) => ids.includes(id) }
}

export type SelectionApi = ReturnType<typeof useSelection>
