import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="CRM overview"
      description="Pipeline health and team activity."
      metrics={["Open deals", "New leads", "Win rate"]}
    />
  )
}
