import { Navigate } from "react-router"
import { useAuth } from "@/context/auth-context"
import { DEFAULT_AUTHENTICATED_ROUTE, ROUTES } from "@/routes/paths"

export function RootRedirect() {
  const { isAuthenticated } = useAuth()

  return (
    <Navigate
      to={isAuthenticated ? DEFAULT_AUTHENTICATED_ROUTE : ROUTES.LOGIN}
      replace
    />
  )
}
