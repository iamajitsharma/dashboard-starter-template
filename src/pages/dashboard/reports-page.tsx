import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Reports"
      description="View and export dashboard reports."
      metrics={["Weekly summary", "Team activity", "Goal progress"]}
    />
  )
}
