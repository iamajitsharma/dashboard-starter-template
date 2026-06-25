import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Ecommerce overview"
      description="Store performance at a glance."
      metrics={["Orders", "Revenue", "Avg. order value"]}
    />
  )
}
