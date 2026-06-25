export const ROUTES = {
  ROOT: "/",
  LOGIN: "/login",

  DASHBOARD: "/dashboard",
  DASHBOARD_REPORTS: "/dashboard/reports",

  ANALYTICS: "/analytics",
  ANALYTICS_TRAFFIC: "/analytics/traffic",
  ANALYTICS_CONVERSIONS: "/analytics/conversions",

  ECOMMERCE: "/ecommerce",
  ECOMMERCE_PRODUCTS: "/ecommerce/products",
  ECOMMERCE_ORDERS: "/ecommerce/orders",

  CRM: "/crm",
  CRM_CONTACTS: "/crm/contacts",
  CRM_DEALS: "/crm/deals",

  FINANCE: "/finance",
  FINANCE_INVOICES: "/finance/invoices",
  FINANCE_TRANSACTIONS: "/finance/transactions",

  BLOG: "/blog",
  BLOG_DRAFTS: "/blog/drafts",
  BLOG_CATEGORIES: "/blog/categories",

  FILES: "/files",
  FILES_SHARED: "/files/shared",
  FILES_RECENT: "/files/recent",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

export const DEFAULT_AUTHENTICATED_ROUTE = ROUTES.DASHBOARD
