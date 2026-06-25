import type { ReactNode } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type DashboardPageShellProps = {
  title: string
  description: string
  metrics?: string[]
  children?: ReactNode
}

export function DashboardPageShell({
  title,
  description,
  metrics = ["Metric A", "Metric B", "Metric C", ],
  children,
}: DashboardPageShellProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>

      {children ?? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((label) => (
            <Card key={label}>
              <CardHeader>
                <CardTitle>{label}</CardTitle>
                <CardDescription>Sample metric</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-medium">—</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
