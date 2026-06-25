import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Recent files"
      description="Quick access to files you opened lately."
      metrics={["Today", "This week", "Pinned"]}
    />
  )
}
