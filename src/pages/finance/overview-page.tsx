import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Finance overview"
      description="Cash flow and financial health."
      metrics={["Balance", "Income", "Expenses"]}
    />
  )
}
