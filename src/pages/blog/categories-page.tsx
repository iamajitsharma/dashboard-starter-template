import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Categories"
      description="Organize posts by topic."
      metrics={["Categories", "Tagged posts", "Uncategorized"]}
    />
  )
}
