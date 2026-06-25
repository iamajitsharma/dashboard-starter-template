import { Navigate, Outlet } from "react-router"
import { useAuth } from "@/context/auth-context"
import { DEFAULT_AUTHENTICATED_ROUTE } from "@/routes/paths"

export function GuestRoute() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to={DEFAULT_AUTHENTICATED_ROUTE} replace />
  }

  return <Outlet />
}
