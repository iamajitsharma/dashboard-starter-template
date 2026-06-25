import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { Link, useLocation } from "react-router"
import { ArrowLeftToLine, ArrowRightFromLine, Menu } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  dashboardMenuGroups,
  type DashboardMenuItem,
} from "@/layouts/dashboard-menu"
import { cn } from "@/lib/utils"

const SIDEBAR_COLLAPSED_STORAGE_KEY = "dashboard-sidebar-collapsed"

type SidebarContextValue = {
  collapsed: boolean
  toggleCollapsed: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider")
  }

  return context
}

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsedState] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === "true"
    } catch {
      return false
    }
  })

  function setCollapsed(value: boolean) {
    setCollapsedState(value)
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, String(value))
    } catch {
      // Ignore storage errors in private browsing or restricted environments.
    }
  }

  const value = useMemo(
    () => ({
      collapsed,
      toggleCollapsed: () => setCollapsed(!collapsed),
    }),
    [collapsed],
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

export function DashboardSidebarTrigger() {
  const { collapsed, toggleCollapsed } = useSidebar()

  return (
    <Button
      variant="outline"
      size="icon-sm"
      onClick={toggleCollapsed}
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      className="hidden md:inline-flex cursor-pointer border-none"
    >
      {collapsed ? <ArrowLeftToLine /> : <ArrowRightFromLine />}
     
    </Button>
  )
}

function isMenuItemActive(item: DashboardMenuItem, pathname: string): boolean {
  if (item.to && (pathname === item.to || pathname.startsWith(`${item.to}/`))) {
    return true
  }

  return item.children?.some((child) => isMenuItemActive(child, pathname)) ?? false
}

function collectOpenAccordionIds(
  items: DashboardMenuItem[],
  pathname: string,
): string[] {
  const openIds: string[] = []

  for (const item of items) {
    if (!item.children?.length) {
      continue
    }

    if (isMenuItemActive(item, pathname)) {
      openIds.push(item.id)
    }

    openIds.push(...collectOpenAccordionIds(item.children, pathname))
  }

  return openIds
}

function SidebarLink({
  item,
  isActive,
  depth = 0,
  onNavigate,
}: {
  item: DashboardMenuItem
  isActive: boolean
  depth?: number
  onNavigate?: () => void
}) {
  if (!item.to) {
    return null
  }

  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className={cn(
        "block rounded-md px-3 py-2 text-xs no-underline transition-colors",
        isActive
          ? "bg-muted font-medium text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
      style={{ paddingLeft: `${12 + depth * 12}px` }}
    >
      {item.label}
    </Link>
  )
}

function CollapsedMenuDropdownItems({
  items,
  pathname,
  onNavigate,
}: {
  items: DashboardMenuItem[]
  pathname: string
  onNavigate?: () => void
}) {
  return items.map((item) => {
    if (item.children?.length) {
      return (
        <DropdownMenuSub key={item.id}>
          <DropdownMenuSubTrigger>{item.label}</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <CollapsedMenuDropdownItems
              items={item.children}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      )
    }

    if (!item.to) {
      return null
    }

    const isActive = isMenuItemActive(item, pathname)

    return (
      <DropdownMenuItem
        key={item.id}
        className={cn(isActive && "bg-muted text-foreground")}
        render={<Link to={item.to} onClick={onNavigate} />}
      >
        {item.label}
      </DropdownMenuItem>
    )
  })
}

function CollapsedSidebarMenuItem({
  item,
  pathname,
  onNavigate,
}: {
  item: DashboardMenuItem
  pathname: string
  onNavigate?: () => void
}) {
  const Icon = item.icon
  const isActive = isMenuItemActive(item, pathname)

  if (item.children?.length) {
    if (!Icon) {
      return null
    }

    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={item.label}
          title={item.label}
          className={cn(
            "flex size-8 items-center justify-center rounded-md outline-none transition-colors",
            isActive
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <Icon className="size-4 shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start" sideOffset={12}>
          <DropdownMenuLabel>{item.label}</DropdownMenuLabel>
          <CollapsedMenuDropdownItems
            items={item.children}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  if (!item.to || !Icon) {
    return null
  }

  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      aria-label={item.label}
      title={item.label}
      className={cn(
        "flex size-8 items-center justify-center rounded-md no-underline transition-colors",
        isActive
          ? "bg-muted text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="size-4 shrink-0" />
    </Link>
  )
}

function CollapsedSidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()

  return (
    <nav className="flex flex-col items-center gap-4">
      {dashboardMenuGroups.map((group, groupIndex) => (
        <div
          key={group.label}
          className={cn(
            "flex w-full flex-col items-center gap-1",
            groupIndex > 0 && "border-t border-border/50 pt-4",
          )}
        >
          {group.items.map((item) => (
            <CollapsedSidebarMenuItem
              key={item.id}
              item={item}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ))}
    </nav>
  )
}

function SidebarMenuTree({
  items,
  pathname,
  depth = 0,
  onNavigate,
}: {
  items: DashboardMenuItem[]
  pathname: string
  depth?: number
  onNavigate?: () => void
}) {
  const accordionItems = items.filter((item) => item.children?.length)
  const leafItems = items.filter((item) => !item.children?.length)
  const defaultOpenIds = useMemo(
    () => collectOpenAccordionIds(accordionItems, pathname),
    [accordionItems, pathname],
  )

  return (
    <div className="my-2 flex flex-col gap-2">
      {leafItems.map((item) => (
        <SidebarLink
          key={item.id}
          item={item}
          isActive={isMenuItemActive(item, pathname)}
          depth={depth}
          onNavigate={onNavigate}
        />
      ))}

      {accordionItems.length > 0 ? (
        <Accordion
          multiple
          defaultValue={defaultOpenIds}
          className="gap-0.5 rounded-none border-0 bg-transparent"
        >
          {accordionItems.map((item) => {
            const Icon = item.icon
            const isActive = isMenuItemActive(item, pathname)

            return (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-0 data-open:bg-transparent not-last:border-b-0"
              >
                <AccordionTrigger
                  className={cn(
                    "cursor-pointer items-center gap-2 rounded-md px-3 py-2 no-underline hover:no-underline",
                    "**:data-[slot=accordion-trigger-icon]:size-3.5",
                    isActive
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                  style={{ paddingLeft: `${12 + depth * 12}px` }}
                >
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    {Icon ? <Icon className="size-4 shrink-0" /> : null}
                    <span className="truncate font-medium text-xs">{item.label}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0 [&_a]:no-underline">
                  <SidebarMenuTree
                    items={item.children ?? []}
                    pathname={pathname}
                    depth={depth + 1}
                    onNavigate={onNavigate}
                  />
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      ) : null}
    </div>
  )
}

function SidebarNav({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean
  onNavigate?: () => void
}) {
  const { pathname } = useLocation()

  if (collapsed) {
    return <CollapsedSidebarNav onNavigate={onNavigate} />
  }

  return (
    <nav className="flex flex-col gap-6">
      {dashboardMenuGroups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {group.label}
          </p>
          <SidebarMenuTree
            items={group.items}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        </div>
      ))}
    </nav>
  )
}

function SidebarShell({
  className,
  collapsed = false,
  onNavigate,
}: {
  className?: string
  collapsed?: boolean
  onNavigate?: () => void
}) {
  return (
    <aside
      className={cn(
        "flex h-full min-h-0 shrink-0 flex-col overflow-hidden border-r border-dashed bg-card transition-[width] duration-200 ease-in-out",
        collapsed ? "w-16" : "w-56",
        className,
      )}
    >
      <div
        className={cn(
          "shrink-0 py-4",
          collapsed ? "px-2" : "px-4",
        )}
      >
        {!collapsed ? (
          <div className="min-w-0">
            <p className="text-sm font-medium">Workspace</p>
            <p className="text-xs text-muted-foreground">Dashboard starter</p>
          </div>
        ) : null}
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <div className={cn("py-4", collapsed ? "px-2" : "px-3")}>
          <SidebarNav collapsed={collapsed} onNavigate={onNavigate} />
        </div>
      </ScrollArea>
    </aside>
  )
}

export function DashboardSidebar() {
  const { collapsed } = useSidebar()

  return (
    <div className="hidden h-svh shrink-0 md:flex">
      <SidebarShell collapsed={collapsed} />
    </div>
  )
}

export function DashboardMobileSidebar() {
  const [open, setOpen] = useState(false)

  function handleNavigate() {
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon-sm"
            className="md:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <Menu className="size-4" />
      </SheetTrigger>
      <SheetContent side="left" className="w-64 gap-0 p-0 sm:max-w-xs">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation menu</SheetTitle>
        </SheetHeader>
        <SidebarShell
          className="h-full w-full border-0"
          onNavigate={handleNavigate}
        />
      </SheetContent>
    </Sheet>
  )
}
