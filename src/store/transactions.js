import { create } from 'zustand'

export const useTransactionStore = create((set, get) => ({
  transactions: [],
  createTransaction: ({ userId, items, total }) => {
    const id = 't' + (get().transactions.length + 1)
    const createdAt = new Date().toISOString()
    const tx = { id, userId, items, total, createdAt }
    set({ transactions: [tx, ...get().transactions] })
    return tx
  },
}))


