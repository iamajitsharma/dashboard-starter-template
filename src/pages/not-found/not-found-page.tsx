import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { ROUTES } from "@/routes/paths"

export function Component() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-4xl font-medium tracking-tight">404</h1>
      <p className="max-w-sm text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button render={<Link to={ROUTES.ROOT} />}>Go home</Button>
    </div>
  )
}
