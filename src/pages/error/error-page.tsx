import { useRouteError, isRouteErrorResponse, Link } from "react-router"
import { Button } from "@/components/ui/button"
import { ROUTES } from "@/routes/paths"

export function Component() {
  const error = useRouteError()

  let title = "Something went wrong"
  let message = "An unexpected error occurred. Please try again."

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    message = error.data?.message ?? message
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-2xl font-medium tracking-tight">{title}</h1>
      <p className="max-w-md text-muted-foreground">{message}</p>
      <Button render={<Link to={ROUTES.ROOT} />}>Go home</Button>
    </div>
  )
}
