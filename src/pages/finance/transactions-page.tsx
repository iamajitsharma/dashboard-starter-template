import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Transactions"
      description="Review recent account activity."
      metrics={["Credits", "Debits", "Pending"]}
    />
  )
}
