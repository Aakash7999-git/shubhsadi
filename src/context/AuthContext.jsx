import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getCurrentDemoAccount, loginDemoAccount, logoutDemoAccount } from '../utils/demoAuth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(null)
  useEffect(() => setAccount(getCurrentDemoAccount()), [])
  const value = useMemo(() => ({
    account,
    isAuthenticated: Boolean(account),
    login: async (...args) => {
      const current = await loginDemoAccount(...args)
      setAccount(current)
      return current
    },
    logout: () => {
      logoutDemoAccount()
      setAccount(null)
    },
  }), [account])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
