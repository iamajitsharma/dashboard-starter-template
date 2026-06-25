import { Navigate, Outlet, useLocation } from "react-router"
import { useAuth } from "@/context/auth-context"
import { ROUTES } from "@/routes/paths"

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />
  }

  return <Outlet />
}
