"use client";

import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Car,
  Users,
  FileText,
  Settings,
  Calculator,
  LogOut,
  MapPin,
} from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();
  const t = useTranslations("Admin");

  const sidebarItems = [
    { href: "/admin", label: t("dashboard"), icon: LayoutDashboard },
    { href: "/admin/cars", label: t("fleetManagement"), icon: Car },
    { href: "/admin/bookings", label: t("bookings"), icon: FileText },
    { href: "/admin/documents", label: t("documents"), icon: FileText },
    { href: "/admin/gps", label: t("gpsTracking"), icon: MapPin },
    { href: "/admin/customers", label: t("customers"), icon: Users },
    { href: "/admin/roi", label: t("roiCalculator"), icon: Calculator },
    { href: "/admin/analysis", label: "Analysis", icon: LayoutDashboard }, // TODO: Add translation
    { href: "/admin/settings", label: t("settings"), icon: Settings },
  ];

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-muted/40 text-muted-foreground">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <Car className="h-6 w-6" />
          <span>{t("title")}</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                pathname === item.href
                  ? "bg-muted text-primary"
                  : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary"
        >
          <LogOut className="h-4 w-4" />
          {t("exitAdmin")}
        </Link>
      </div>
    </div>
  );
}
