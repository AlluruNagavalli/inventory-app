import { create } from 'zustand'

let counter = 0

export const useToastStore = create((set, get) => ({
  toasts: [], // { id, message, type }
  addToast: (message, type = 'success', timeoutMs = 2000) => {
    const id = `t_${Date.now()}_${counter++}`
    set({ toasts: [...get().toasts, { id, message, type }] })
    if (timeoutMs > 0) {
      setTimeout(() => get().removeToast(id), timeoutMs)
    }
    return id
  },
  removeToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
  clear: () => set({ toasts: [] }),
}))


