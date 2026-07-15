import { create } from 'zustand'
import type { UserInfo, MenuItem } from '@/api/user'
import { storage } from '@/utils/storage'

const TOKEN_KEY = 'token'

interface AuthState {
  token: string | null
  user: UserInfo | null
  menus: MenuItem[]
  isLogged: boolean
  setUser: (user: UserInfo) => void
  setMenus: (menus: MenuItem[]) => void
  setToken: (token: string) => void
  logout: () => void
  /** Token 刷新（供请求层调用） */
  refreshToken: () => Promise<string>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: storage.get<string>(TOKEN_KEY),
  user: null,
  menus: [],
  get isLogged() { return !!get().token },
  setUser: (user) => set({ user }),
  setMenus: (menus) => set({ menus }),
  setToken: (token) => { storage.set(TOKEN_KEY, token); set({ token }) },
  logout: () => { storage.remove(TOKEN_KEY); set({ token: null, user: null, menus: [] }) },
  refreshToken: async () => {
    // 调用后端 refresh 接口获取新 token
    const res = await fetch('/api/auth/refresh', { method: 'POST' })
    const { data } = await res.json()
    const newToken = data?.token || ''
    get().setToken(newToken)
    return newToken
  },
}))