import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Products"
      description="Manage your product catalog."
      metrics={["Active products", "Low stock", "Categories"]}
    />
  )
}
