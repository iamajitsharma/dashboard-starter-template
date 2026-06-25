import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Drafts"
      description="Work in progress before publishing."
      metrics={["Drafts", "In review", "Rejected"]}
    />
  )
}
