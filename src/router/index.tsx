import { createBrowserRouter } from "react-router"
import { dashboardRoutes } from "@/routes/dashboard"
import { RootLayout } from "@/layouts/root-layout"
import { AuthProvider } from "@/context/auth-context"
import { GuestRoute } from "@/router/guest-route"
import { ProtectedRoute } from "@/router/protected-route"
import { RootRedirect } from "@/router/root-redirect"
import { Component as ErrorPage } from "@/pages/error/error-page"

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthProvider>
        <RootLayout />
      </AuthProvider>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <RootRedirect />,
      },
      {
        element: <GuestRoute />,
        children: [
          {
            path: "login",
            lazy: () => import("@/pages/login/login-page"),
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            lazy: async () => {
              const { DashboardLayout } = await import(
                "@/layouts/dashboard-layout"
              )
              return { Component: DashboardLayout }
            },
            children: dashboardRoutes,
          },
        ],
      },
      {
        path: "*",
        lazy: () => import("@/pages/not-found/not-found-page"),
      },
    ],
  },
])
