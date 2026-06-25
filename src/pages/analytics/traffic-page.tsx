import { DashboardPageShell } from "@/components/dashboard/dashboard-page-shell"

export function Component() {
  return (
    <DashboardPageShell
      title="Traffic"
      description="Track visits, sources, and landing pages."
      metrics={["Organic", "Direct", "Referral"]}
    />
  )
}
