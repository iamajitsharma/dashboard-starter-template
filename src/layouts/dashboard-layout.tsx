import { Outlet, useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import {
  DashboardMobileSidebar,
  DashboardSidebar,
  DashboardSidebarTrigger,
  SidebarProvider,
} from "@/layouts/dashboard-sidebar"
import { useAuth } from "@/context/auth-context"
import { ROUTES } from "@/routes/paths"

export function DashboardLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <SidebarProvider>
      <div className="flex h-svh w-full bg-background text-foreground">
        <DashboardSidebar />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border/50 bg-background/80 px-6 backdrop-blur-md supports-backdrop-filter:bg-background/60">
            <DashboardMobileSidebar />
            <DashboardSidebarTrigger />
            <div className="ml-auto">
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Log out
              </Button>
            </div>
          </header>
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
