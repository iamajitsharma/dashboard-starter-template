import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="All files"
      description="Browse everything in your workspace."
      metrics={["Files", "Folders", "Storage used"]}
    />
  )
}
