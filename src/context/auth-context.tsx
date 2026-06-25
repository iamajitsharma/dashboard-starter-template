import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  BYPASS_AUTH,
  checkIsAuthenticated,
  clearAccessToken,
  setAccessToken,
} from "@/lib/auth"

type AuthContextValue = {
  isAuthenticated: boolean
  login: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(checkIsAuthenticated)

  const login = useCallback((token: string) => {
    setAccessToken(token)
    setIsAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    if (BYPASS_AUTH) return
    clearAccessToken()
    setIsAuthenticated(false)
  }, [])

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
