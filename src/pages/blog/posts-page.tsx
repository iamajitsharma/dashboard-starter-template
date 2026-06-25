import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Posts"
      description="Published articles and updates."
      metrics={["Published", "Scheduled", "Views"]}
    />
  )
}
