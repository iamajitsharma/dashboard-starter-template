import { Link, Outlet, useLocation } from "react-router"
import { findDashboardSection } from "@/routes/dashboard"
import { cn } from "@/lib/utils"

export function DashboardSectionLayout() {
  const { pathname } = useLocation()
  const section = findDashboardSection(pathname)

  if (!section) {
    return <Outlet />
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      <nav className="flex flex-wrap gap-2 border-b border-border pb-4">
        
      </nav>
      <Outlet />
    </div>
  )
}
