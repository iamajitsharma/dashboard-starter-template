import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Conversions"
      description="Monitor funnel steps and conversion rates."
      metrics={["Sign-ups", "Trials", "Purchases"]}
    />
  )
}
