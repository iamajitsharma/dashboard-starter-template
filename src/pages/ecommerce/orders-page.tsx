import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Orders"
      description="Review and fulfill customer orders."
      metrics={["Pending", "Shipped", "Returns"]}
    />
  )
}
