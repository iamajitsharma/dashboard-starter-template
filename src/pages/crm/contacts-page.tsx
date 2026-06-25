import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Contacts"
      description="Manage people and organizations."
      metrics={["Total contacts", "New this week", "Segments"]}
    />
  )
}
