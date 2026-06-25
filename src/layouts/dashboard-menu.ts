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

export type DashboardMenuItem = {
  id: string
  label: string
  to?: string
  icon?: LucideIcon
  children?: DashboardMenuItem[]
}

export type DashboardMenuGroup = {
  label: string
  items: DashboardMenuItem[]
}

export const dashboardMenuGroups: DashboardMenuGroup[] = [
  {
    label: "Main",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        to: ROUTES.DASHBOARD,
        children: [
          { id: "dashboard-overview", label: "Overview", to: ROUTES.DASHBOARD },
          {
            id: "dashboard-reports",
            label: "Reports",
            to: ROUTES.DASHBOARD_REPORTS,
          },
        ],
      },
    ],
  },
  {
    label: "Insights",
    items: [
      {
        id: "analytics",
        label: "Analytics",
        icon: BarChart3,
        to: ROUTES.ANALYTICS,
        children: [
          { id: "analytics-overview", label: "Overview", to: ROUTES.ANALYTICS },
          { id: "analytics-traffic", label: "Traffic", to: ROUTES.ANALYTICS_TRAFFIC },
          {
            id: "analytics-engagement",
            label: "Engagement",
            children: [
              {
                id: "analytics-conversions",
                label: "Conversions",
                to: ROUTES.ANALYTICS_CONVERSIONS,
              },
              {
                id: "analytics-funnels",
                label: "Funnels",
                to: ROUTES.ANALYTICS_CONVERSIONS,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Business",
    items: [
      {
        id: "ecommerce",
        label: "Ecommerce",
        icon: ShoppingCart,
        to: ROUTES.ECOMMERCE,
        children: [
          { id: "ecommerce-overview", label: "Overview", to: ROUTES.ECOMMERCE },
          {
            id: "ecommerce-products",
            label: "Products",
            to: ROUTES.ECOMMERCE_PRODUCTS,
          },
          { id: "ecommerce-orders", label: "Orders", to: ROUTES.ECOMMERCE_ORDERS },
        ],
      },
      {
        id: "crm",
        label: "CRM",
        icon: Users,
        to: ROUTES.CRM,
        children: [
          { id: "crm-overview", label: "Overview", to: ROUTES.CRM },
          { id: "crm-contacts", label: "Contacts", to: ROUTES.CRM_CONTACTS },
          { id: "crm-deals", label: "Deals", to: ROUTES.CRM_DEALS },
        ],
      },
      {
        id: "finance",
        label: "Finance",
        icon: Wallet,
        to: ROUTES.FINANCE,
        children: [
          { id: "finance-overview", label: "Overview", to: ROUTES.FINANCE },
          {
            id: "finance-invoices",
            label: "Invoices",
            to: ROUTES.FINANCE_INVOICES,
          },
          {
            id: "finance-transactions",
            label: "Transactions",
            to: ROUTES.FINANCE_TRANSACTIONS,
          },
        ],
      },
    ],
  },
  {
    label: "Content",
    items: [
      {
        id: "blog",
        label: "Blog",
        icon: FileText,
        to: ROUTES.BLOG,
        children: [
          { id: "blog-posts", label: "Posts", to: ROUTES.BLOG },
          { id: "blog-drafts", label: "Drafts", to: ROUTES.BLOG_DRAFTS },
          {
            id: "blog-categories",
            label: "Categories",
            to: ROUTES.BLOG_CATEGORIES,
          },
        ],
      },
      {
        id: "files",
        label: "Files",
        icon: FolderOpen,
        to: ROUTES.FILES,
        children: [
          { id: "files-all", label: "All files", to: ROUTES.FILES },
          { id: "files-shared", label: "Shared", to: ROUTES.FILES_SHARED },
          { id: "files-recent", label: "Recent", to: ROUTES.FILES_RECENT },
        ],
      },
    ],
  },
]
