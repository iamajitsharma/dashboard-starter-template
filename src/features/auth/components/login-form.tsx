import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/context/auth-context"
import { DEFAULT_AUTHENTICATED_ROUTE } from "@/routes/paths"
import { useState, type FormEvent } from "react"
import { useLocation, useNavigate } from "react-router"


const LoginForm = () => {
    const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const from =
  (location.state as { from?: { pathname: string } } | null)?.from
    ?.pathname ?? DEFAULT_AUTHENTICATED_ROUTE

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  setIsSubmitting(true)

  // Replace with your real authentication API call.
  await new Promise((resolve) => setTimeout(resolve, 400))
  login("mock-access-token")
  navigate(from, { replace: true })
  setIsSubmitting(false)
}
  return (
  
      <Card className="w-full max-w-md border-none">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>
            Enter your credentials to access the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent >
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-9 rounded-2xl border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                placeholder="you@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-9 rounded-2xl border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                placeholder="••••••••"
              />
            </div>
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
  
  )
}

export default LoginForm