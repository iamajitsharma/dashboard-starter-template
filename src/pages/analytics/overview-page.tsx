import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Analytics overview"
      description="High-level performance across your product."
      metrics={["Visitors", "Bounce rate", "Avg. session"]}
    />
  )
}
