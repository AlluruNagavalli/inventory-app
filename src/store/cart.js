import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [], // { product, quantity }
  addToCart: (product) => {
    const { items } = get()
    const existing = items.find((i) => i.product.id === product.id)
    if (existing) {
      const updated = items.map((i) =>
        i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
      )
      set({ items: updated })
    } else {
      set({ items: [...items, { product, quantity: 1 }] })
    }
  },
  removeFromCart: (productId) => {
    set({ items: get().items.filter((i) => i.product.id !== productId) })
  },
  setQuantity: (productId, qty) => {
    const updated = get().items.map((i) =>
      i.product.id === productId ? { ...i, quantity: Math.max(1, qty) } : i
    )
    set({ items: updated })
  },
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
}))


