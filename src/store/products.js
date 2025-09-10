import { create } from 'zustand'

const initialProducts = [
  { id: 'p1', name: 'Laptop', price: 999.99, quantity: 10, image: 'https://picsum.photos/seed/laptop/300/200' },
  { id: 'p2', name: 'Headphones', price: 199.99, quantity: 25, image: 'https://picsum.photos/seed/headphones/300/200' },
  { id: 'p3', name: 'Keyboard', price: 79.99, quantity: 30, image: 'https://picsum.photos/seed/keyboard/300/200' },
  { id: 'p4', name: 'Mouse', price: 49.99, quantity: 50, image: 'https://picsum.photos/seed/mouse/300/200' },
]

export const useProductStore = create((set, get) => ({
  products: initialProducts,
  decrementStock: (productId, qty) => {
    const updated = get().products.map((p) =>
      p.id === productId ? { ...p, quantity: Math.max(0, p.quantity - qty) } : p
    )
    set({ products: updated })
  },
  addProduct: (product) => set({ products: [...get().products, product] }),
  updateProduct: (productId, updates) => {
    const updated = get().products.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    set({ products: updated })
  },
  deleteProduct: (productId) => {
    set({ products: get().products.filter((p) => p.id !== productId) })
  },
}))


