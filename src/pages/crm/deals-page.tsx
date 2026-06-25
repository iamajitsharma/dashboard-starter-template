import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Deals"
      description="Track opportunities through your pipeline."
      metrics={["In progress", "Won", "Lost"]}
    />
  )
}
