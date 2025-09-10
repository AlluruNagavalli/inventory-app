import { create } from 'zustand'

// Roles: 'customer' | 'admin'
export const useAuthStore = create((set) => ({
  user: null,
  login: (role = 'customer', name = role === 'admin' ? 'Admin' : 'Customer') =>
    set({ user: { id: 'u1', name, role } }),
  signup: ({ name, role }) => set({ user: { id: 'u1', name, role: role || 'customer' } }),
  logout: () => set({ user: null }),
  isAdmin: () => {
    const state = useAuthStore.getState()
    return state.user?.role === 'admin'
  },
}))


