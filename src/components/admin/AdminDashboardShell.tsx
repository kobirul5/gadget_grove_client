"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  Menu,
  PackageSearch,
  PanelLeftClose,
  PanelLeftOpen,
  Tags,
  UsersRound,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ThemeToggle from "@/components/shared/navbar/ThemeToggle";

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/dashboard/products", icon: Boxes },
  { label: "Inventory", href: "/dashboard/inventory", icon: ClipboardList },
  { label: "Categories", href: "/dashboard/categories", icon: Tags },
  { label: "Orders", href: "/dashboard/orders", icon: PackageSearch },
  { label: "Customers", href: "/dashboard/customers", icon: UsersRound },
];

const pageHeadings: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Store overview" },
  "/dashboard/products": {
    title: "Products",
    subtitle: "Manage your product catalog",
  },
  "/dashboard/inventory": {
    title: "Inventory",
    subtitle: "Track stock and low inventory",
  },
  "/dashboard/categories": {
    title: "Categories",
    subtitle: "Browse storefront category coverage",
  },
  "/dashboard/orders": {
    title: "Orders",
    subtitle: "Review locally saved checkout orders",
  },
  "/dashboard/customers": {
    title: "Customers",
    subtitle: "View customers from saved orders",
  },
};

// Preserves expanded default on fresh load while keeping toggle state across dashboard route switches.
let persistedSidebarCollapsed = false;

function SidebarTooltip({
  label,
  visible,
}: {
  label: string;
  visible: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {visible ? (
        <motion.span
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className="pointer-events-none absolute top-1/2 left-full z-[60] ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-text-primary shadow-lg shadow-primary/10 md:block"
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, x: -4, scale: 0.96 }
          }
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, x: -4, scale: 0.96 }
          }
          role="tooltip"
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {label}
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

export default function AdminDashboardShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(
    () => persistedSidebarCollapsed,
  );
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const heading = pageHeadings[pathname] ?? pageHeadings["/dashboard"];

  function closeNavigation() {
    setIsMobileNavigationOpen(false);
  }

  function toggleSidebarCollapse() {
    setHoveredItem(null);
    setIsCollapsed((previous) => {
      const next = !previous;
      persistedSidebarCollapsed = next;
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-background-soft text-text-primary">
      {isMobileNavigationOpen ? (
        <button
          aria-label="Close dashboard navigation"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={closeNavigation}
          type="button"
        />
      ) : null}

      <aside
        aria-label="Dashboard sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-border bg-surface transition-[width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isCollapsed ? "md:w-20" : "md:w-64"
        } ${
          isMobileNavigationOpen
            ? "flex translate-x-0"
            : "hidden -translate-x-full md:flex md:translate-x-0"
        }`}
      >
        <div
          className={`flex min-h-16 items-center border-b border-border transition-[padding] duration-300 ${
            isCollapsed ? "justify-between px-5 md:justify-center md:px-3" : "justify-between px-5"
          }`}
        >
          <div
            className="relative flex items-center"
            onBlur={() =>
              setHoveredItem((current) => (current === "brand" ? null : current))
            }
            onFocus={() => {
              if (isCollapsed) setHoveredItem("brand");
            }}
            onMouseEnter={() => {
              if (isCollapsed) setHoveredItem("brand");
            }}
            onMouseLeave={() =>
              setHoveredItem((current) => (current === "brand" ? null : current))
            }
          >
            <Link
              aria-label="Gadget Grove dashboard home"
              className="inline-flex items-center gap-2 rounded-lg text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              href="/dashboard"
              onClick={closeNavigation}
            >
              <Image
                alt=""
                className="size-9 shrink-0 rounded-xl bg-surface p-0.5 object-contain ring-1 ring-border"
                height={1280}
                src="/logo.png"
                width={1280}
              />
              <span
                className={`whitespace-nowrap transition-opacity duration-200 ${
                  isCollapsed ? "md:hidden" : "inline"
                }`}
              >
                Gadget <span className="text-primary">Grove</span>
              </span>
            </Link>
            <SidebarTooltip
              label="Gadget Grove"
              visible={isCollapsed && hoveredItem === "brand"}
            />
          </div>

          <button
            aria-label="Close dashboard navigation"
            className="grid size-9 place-items-center rounded-lg text-text-secondary hover:bg-surface-secondary md:hidden"
            onClick={closeNavigation}
            type="button"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div
          className={`flex min-h-12 items-center border-b border-border transition-[padding] duration-300 ${
            isCollapsed
              ? "justify-between px-4 py-2.5 md:justify-center md:px-2"
              : "justify-between px-4 py-2.5"
          }`}
        >
          <p
            className={`text-xs font-semibold uppercase tracking-wide text-text-secondary ${
              isCollapsed ? "md:hidden" : ""
            }`}
          >
            Workspace
          </p>

          <div
            className="relative hidden md:block"
            onBlur={() =>
              setHoveredItem((current) => (current === "toggle" ? null : current))
            }
            onFocus={() => {
              if (isCollapsed) setHoveredItem("toggle");
            }}
            onMouseEnter={() => {
              if (isCollapsed) setHoveredItem("toggle");
            }}
            onMouseLeave={() =>
              setHoveredItem((current) => (current === "toggle" ? null : current))
            }
          >
            <button
              aria-expanded={!isCollapsed}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="grid size-8 place-items-center rounded-lg border border-border bg-background text-text-secondary transition-colors hover:border-primary/40 hover:bg-surface-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              onClick={toggleSidebarCollapse}
              type="button"
            >
              {isCollapsed ? (
                <PanelLeftOpen aria-hidden="true" className="size-4" />
              ) : (
                <PanelLeftClose aria-hidden="true" className="size-4" />
              )}
            </button>
            <SidebarTooltip
              label="Expand sidebar"
              visible={isCollapsed && hoveredItem === "toggle"}
            />
          </div>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 px-3 py-4">
          <ul className="space-y-1">
            {navigation.map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href;

              return (
                <li
                  className="relative"
                  key={label}
                  onBlur={() =>
                    setHoveredItem((current) => (current === label ? null : current))
                  }
                  onFocus={() => {
                    if (isCollapsed) setHoveredItem(label);
                  }}
                  onMouseEnter={() => {
                    if (isCollapsed) setHoveredItem(label);
                  }}
                  onMouseLeave={() =>
                    setHoveredItem((current) => (current === label ? null : current))
                  }
                >
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    aria-label={isCollapsed ? label : undefined}
                    className={`flex min-h-11 items-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isCollapsed
                        ? "gap-3 px-3 md:justify-center md:gap-0 md:px-0"
                        : "gap-3 px-3"
                    } ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
                    }`}
                    href={href}
                    onClick={closeNavigation}
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    <span
                      className={`truncate ${isCollapsed ? "md:hidden" : ""}`}
                    >
                      {label}
                    </span>
                  </Link>
                  <SidebarTooltip
                    label={label}
                    visible={isCollapsed && hoveredItem === label}
                  />
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-border p-4">
          <div
            className={`flex items-center rounded-xl bg-surface-secondary transition-[padding] duration-300 ${
              isCollapsed
                ? "gap-3 p-3 md:flex-col md:justify-center md:gap-2.5 md:p-2"
                : "gap-3 p-3"
            }`}
          >
            <div
              className="relative"
              onBlur={() =>
                setHoveredItem((current) => (current === "admin" ? null : current))
              }
              onFocus={() => {
                if (isCollapsed) setHoveredItem("admin");
              }}
              onMouseEnter={() => {
                if (isCollapsed) setHoveredItem("admin");
              }}
              onMouseLeave={() =>
                setHoveredItem((current) => (current === "admin" ? null : current))
              }
            >
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
              >
                A
              </span>
              <SidebarTooltip
                label="Store admin"
                visible={isCollapsed && hoveredItem === "admin"}
              />
            </div>

            <span
              className={`min-w-0 flex-1 ${isCollapsed ? "md:hidden" : ""}`}
            >
              <span className="block truncate text-sm font-semibold">
                Store admin
              </span>
              <span className="block text-xs text-text-secondary">
                Local dashboard
              </span>
            </span>

            <div
              className="relative"
              onBlur={() =>
                setHoveredItem((current) => (current === "theme" ? null : current))
              }
              onFocus={() => {
                if (isCollapsed) setHoveredItem("theme");
              }}
              onMouseEnter={() => {
                if (isCollapsed) setHoveredItem("theme");
              }}
              onMouseLeave={() =>
                setHoveredItem((current) => (current === "theme" ? null : current))
              }
            >
              <ThemeToggle />
              <SidebarTooltip
                label="Toggle theme"
                visible={isCollapsed && hoveredItem === "theme"}
              />
            </div>
          </div>
        </div>
      </aside>

      <div
        className={`min-w-0 transition-[margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isCollapsed ? "md:ml-20" : "md:ml-64"
        }`}
      >
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-expanded={isMobileNavigationOpen}
              aria-label={
                isMobileNavigationOpen
                  ? "Close dashboard navigation"
                  : "Open dashboard navigation"
              }
              className="grid size-10 shrink-0 place-items-center rounded-lg border border-border text-text-secondary hover:bg-surface-secondary md:hidden"
              onClick={() =>
                setIsMobileNavigationOpen((isOpen) => !isOpen)
              }
              type="button"
            >
              <Menu aria-hidden="true" className="size-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold sm:text-base">
                {heading.title}
              </p>
              <p className="hidden text-xs text-text-secondary sm:block">
                {heading.subtitle}
              </p>
            </div>
          </div>
          <Link
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4 sm:text-sm"
            href="/products"
          >
            Browse products
          </Link>
        </header>

        <div className="mx-auto w-full max-w-[1500px] p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
