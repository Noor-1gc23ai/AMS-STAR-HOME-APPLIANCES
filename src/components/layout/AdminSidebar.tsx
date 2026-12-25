"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CalendarCheck,
  ShoppingBag,
  PackageSearch,
  Users,
  Settings,
  Tags,
  BadgePercent,
  TerminalSquare,
  Menu,
  Wrench,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/products", label: "Products", icon: PackageSearch },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/offers", label: "Offers", icon: BadgePercent },
  { href: "/admin/mechanics", label: "Mechanics", icon: Users },
  { href: "/admin/system", label: "System", icon: TerminalSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function isItemActive(pathname: string, href: string) {
  return pathname === href || (href !== "/admin" && pathname.startsWith(href));
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
      {navItems.map((item) => {
        const isActive = isItemActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-150 active:scale-[0.98]",
              isActive
                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm shadow-sidebar-primary/20"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const activeItem = navItems.find((item) => isItemActive(pathname, item.href));

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="w-64 border-r bg-sidebar flex-shrink-0 hidden lg:flex flex-col min-h-screen sticky top-0">
        <div className="h-16 flex items-center px-6 border-b">
          <Link href="/admin" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Wrench className="w-6 h-6" />
            <span>Admin</span>
          </Link>
        </div>
        <NavLinks pathname={pathname} />
        <div className="p-4 border-t">
          <Link href="/">
            <Button variant="outline" className="w-full justify-start gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Site
            </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile / tablet top bar + drawer */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between h-14 px-4 border-b bg-sidebar/95 backdrop-blur supports-[backdrop-filter]:bg-sidebar/80">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-ml-2" aria-label="Open admin menu">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0 flex flex-col bg-sidebar">
            <SheetHeader className="h-16 flex-row items-center justify-start px-6 border-b space-y-0">
              <SheetTitle asChild>
                <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 text-xl font-bold text-primary">
                  <Wrench className="w-6 h-6" />
                  <span>Admin</span>
                </Link>
              </SheetTitle>
            </SheetHeader>
            <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
            <div className="p-4 border-t">
              <Link href="/" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Site
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        <span className="text-sm font-semibold truncate">
          {activeItem?.label ?? "Admin"}
        </span>

        {/* Spacer to keep the title visually centered against the menu button */}
        <div className="w-9" />
      </div>
    </>
  );
}
