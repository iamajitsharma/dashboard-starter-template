import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Shared files"
      description="Files shared with your team."
      metrics={["Shared with me", "Shared by me", "External links"]}
    />
  )
}
