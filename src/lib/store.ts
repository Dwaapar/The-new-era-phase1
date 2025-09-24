import { create } from 'zustand'
import { User } from './types'

interface AppState {
  user: User | null
  setUser: (user: User | null) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  activeModule: string
  setActiveModule: (module: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  sidebarOpen: true,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  activeModule: 'dashboard',
  setActiveModule: (activeModule) => set({ activeModule }),
}))