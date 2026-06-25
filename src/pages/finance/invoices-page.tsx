import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Invoices"
      description="Create, send, and track invoices."
      metrics={["Draft", "Sent", "Overdue"]}
    />
  )
}
