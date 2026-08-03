import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Product, Presentation } from '../data/products'

export type CartLine = {
  key: string
  productName: string
  presentationLabel: string
  price: number
  qty: number
}

type CartContextValue = {
  lines: CartLine[]
  totalCount: number
  totalPrice: number
  lineKey: (productId: string, presentationId: string) => string
  qtyFor: (key: string) => number
  add: (product: Product, presentation: Presentation) => void
  increment: (key: string) => void
  decrement: (key: string) => void
  remove: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function lineKey(productId: string, presentationId: string) {
  return `${productId}:${presentationId}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])

  const add = (product: Product, presentation: Presentation) => {
    const key = lineKey(product.id, presentation.id)
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      }
      return [
        ...prev,
        {
          key,
          productName: product.name,
          presentationLabel: presentation.label,
          price: presentation.price,
          qty: 1,
        },
      ]
    })
  }

  const increment = (key: string) => {
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)))
  }

  const decrement = (key: string) => {
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0))
  }

  const remove = (key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key))
  }

  const clear = () => setLines([])

  const qtyFor = (key: string) => lines.find((l) => l.key === key)?.qty ?? 0

  const totalCount = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines])
  const totalPrice = useMemo(() => lines.reduce((sum, l) => sum + l.qty * l.price, 0), [lines])

  return (
    <CartContext.Provider
      value={{ lines, totalCount, totalPrice, lineKey, qtyFor, add, increment, decrement, remove, clear }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
