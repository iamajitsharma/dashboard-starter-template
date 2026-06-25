import type { ComponentType } from "react"
import type { RouteObject } from "react-router"
import type { LucideIcon } from "lucide-react"
import {
  BarChart3,
  FileText,
  FolderOpen,
  LayoutDashboard,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react"
import { ROUTES } from "@/routes/paths"

type PageLoader = () => Promise<{ Component: ComponentType }>

export type DashboardPage = {
  label: string
  to: string
  /** React Router child segment. Use "" for the section index page. */
  routePath: string
  lazy: PageLoader
}

export type DashboardSection = {
  label: string
  icon: LucideIcon
  /** React Router segment, e.g. "dashboard" */
  routePath: string
  /** Base URL used for sidebar + sub-nav, e.g. "/dashboard" */
  basePath: string
  pages: DashboardPage[]
}

/**
 * Edit this file to add or change dashboard pages.
 * Each section maps to one sidebar group and one nested route tree.
 */
export const dashboardSections: DashboardSection[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    routePath: "dashboard",
    basePath: ROUTES.DASHBOARD,
    pages: [
      {
        label: "Overview",
        to: ROUTES.DASHBOARD,
        routePath: "",
        lazy: () => import("@/pages/dashboard/overview-page"),
      },
      {
        label: "Reports",
        to: ROUTES.DASHBOARD_REPORTS,
        routePath: "reports",
        lazy: () => import("@/pages/dashboard/reports-page"),
      },
    ],
  },
  {
    label: "Analytics",
    icon: BarChart3,
    routePath: "analytics",
    basePath: ROUTES.ANALYTICS,
    pages: [
      {
        label: "Overview",
        to: ROUTES.ANALYTICS,
        routePath: "",
        lazy: () => import("@/pages/analytics/overview-page"),
      },
      {
        label: "Traffic",
        to: ROUTES.ANALYTICS_TRAFFIC,
        routePath: "traffic",
        lazy: () => import("@/pages/analytics/traffic-page"),
      },
      {
        label: "Conversions",
        to: ROUTES.ANALYTICS_CONVERSIONS,
        routePath: "conversions",
        lazy: () => import("@/pages/analytics/conversions-page"),
      },
    ],
  },
  {
    label: "Ecommerce",
    icon: ShoppingCart,
    routePath: "ecommerce",
    basePath: ROUTES.ECOMMERCE,
    pages: [
      {
        label: "Overview",
        to: ROUTES.ECOMMERCE,
        routePath: "",
        lazy: () => import("@/pages/ecommerce/overview-page"),
      },
      {
        label: "Products",
        to: ROUTES.ECOMMERCE_PRODUCTS,
        routePath: "products",
        lazy: () => import("@/pages/ecommerce/products-page"),
      },
      {
        label: "Orders",
        to: ROUTES.ECOMMERCE_ORDERS,
        routePath: "orders",
        lazy: () => import("@/pages/ecommerce/orders-page"),
      },
    ],
  },
  {
    label: "CRM",
    icon: Users,
    routePath: "crm",
    basePath: ROUTES.CRM,
    pages: [
      {
        label: "Overview",
        to: ROUTES.CRM,
        routePath: "",
        lazy: () => import("@/pages/crm/overview-page"),
      },
      {
        label: "Contacts",
        to: ROUTES.CRM_CONTACTS,
        routePath: "contacts",
        lazy: () => import("@/pages/crm/contacts-page"),
      },
      {
        label: "Deals",
        to: ROUTES.CRM_DEALS,
        routePath: "deals",
        lazy: () => import("@/pages/crm/deals-page"),
      },
    ],
  },
  {
    label: "Finance",
    icon: Wallet,
    routePath: "finance",
    basePath: ROUTES.FINANCE,
    pages: [
      {
        label: "Overview",
        to: ROUTES.FINANCE,
        routePath: "",
        lazy: () => import("@/pages/finance/overview-page"),
      },
      {
        label: "Invoices",
        to: ROUTES.FINANCE_INVOICES,
        routePath: "invoices",
        lazy: () => import("@/pages/finance/invoices-page"),
      },
      {
        label: "Transactions",
        to: ROUTES.FINANCE_TRANSACTIONS,
        routePath: "transactions",
        lazy: () => import("@/pages/finance/transactions-page"),
      },
    ],
  },
  {
    label: "Blog",
    icon: FileText,
    routePath: "blog",
    basePath: ROUTES.BLOG,
    pages: [
      {
        label: "Posts",
        to: ROUTES.BLOG,
        routePath: "",
        lazy: () => import("@/pages/blog/posts-page"),
      },
      {
        label: "Drafts",
        to: ROUTES.BLOG_DRAFTS,
        routePath: "drafts",
        lazy: () => import("@/pages/blog/drafts-page"),
      },
      {
        label: "Categories",
        to: ROUTES.BLOG_CATEGORIES,
        routePath: "categories",
        lazy: () => import("@/pages/blog/categories-page"),
      },
    ],
  },
  {
    label: "Files",
    icon: FolderOpen,
    routePath: "files",
    basePath: ROUTES.FILES,
    pages: [
      {
        label: "All files",
        to: ROUTES.FILES,
        routePath: "",
        lazy: () => import("@/pages/files/all-files-page"),
      },
      {
        label: "Shared",
        to: ROUTES.FILES_SHARED,
        routePath: "shared",
        lazy: () => import("@/pages/files/shared-page"),
      },
      {
        label: "Recent",
        to: ROUTES.FILES_RECENT,
        routePath: "recent",
        lazy: () => import("@/pages/files/recent-page"),
      },
    ],
  },
]



function pageToRoute(page: DashboardPage): RouteObject {
  if (!page.routePath) {
    return { index: true, lazy: page.lazy }
  }
  return { path: page.routePath, lazy: page.lazy }
}

export const dashboardRoutes: RouteObject[] = dashboardSections.map(
  (section) => ({
    path: section.routePath,
    children: section.pages.map(pageToRoute),
  }),
)

export function findDashboardSection(pathname: string) {
  return dashboardSections.find(
    (section) =>
      pathname === section.basePath ||
      pathname.startsWith(`${section.basePath}/`),
  )
}
