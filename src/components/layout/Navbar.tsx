"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import {
  LogOut,
  LayoutDashboard,
  UserCircle,
  Bell,
  Menu,
  ShoppingCart,
  X,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Lock body scroll and listen for Escape while the mobile drawer is open
  useEffect(() => {
    if (!isMobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen]);

  if (isAdmin) return null; // Admin has its own layout

  const dashboardHref = user?.role === "ADMIN" ? "/admin" : "/dashboard";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-sm py-2.5"
            : "bg-background/80 backdrop-blur-lg border-b border-border/30 py-3.5"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 transition-transform duration-300 hover:scale-105"
            aria-label="AMS Star Home Appliances"
          >
            <Image
              src="/images/logo/ams-logo.png"
              alt="AMS Star Home Appliances"
              width={48}
              height={48}
              priority
              className="h-10 w-10 object-contain"
            />
            <span className="hidden sm:inline-block lg:hidden xl:inline-block font-heading font-bold text-base tracking-tight text-foreground whitespace-nowrap">
              AMS Star
            </span>
          </Link>

          {/* Desktop Navigation (lg+ avoids tablet cramping) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 bg-secondary/70 dark:bg-slate-900/70 p-1 rounded-full border border-border/60"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "bg-background text-primary shadow-sm font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/60"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link href="/book" className="shrink-0">
              <Button variant="primary" size="default" className="font-semibold shadow-md whitespace-nowrap">
                <Wrench className="w-4 h-4 shrink-0" />
                <span>Book Repair</span>
              </Button>
            </Link>

            {isLoading ? (
              <div className="w-9 h-9 rounded-full bg-muted animate-pulse shrink-0" />
            ) : user ? (
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/dashboard/cart"
                  aria-label="Shopping cart"
                  className="relative p-2.5 rounded-full bg-secondary/70 hover:bg-secondary text-foreground transition-colors border border-border/50"
                >
                  <ShoppingCart className="w-4 h-4" />
                </Link>
                <Link
                  href="/dashboard/notifications"
                  aria-label="Notifications"
                  className="relative p-2.5 rounded-full bg-secondary/70 hover:bg-secondary text-foreground transition-colors border border-border/50"
                >
                  <Bell className="w-4 h-4" />
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      aria-label="Account menu"
                      className="w-10 h-10 rounded-full bg-primary/10 text-primary border border-primary/30 flex items-center justify-center font-bold hover:ring-2 hover:ring-primary/40 transition shrink-0"
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl border-border/60">
                    <DropdownMenuLabel>
                      <div className="flex flex-col min-w-0">
                        <span className="font-semibold truncate">{user.name}</span>
                        <span className="text-xs text-muted-foreground truncate">
                          {user.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem asChild>
                      <Link href={dashboardHref}>
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/profile">
                        <UserCircle className="mr-2 h-4 w-4" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={logout}
                      className="text-destructive focus:text-destructive cursor-pointer"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Link href="/login" className="shrink-0">
                <Button variant="outline" size="default" className="font-medium whitespace-nowrap">
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile / Tablet Quick Actions + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {user && (
              <Link
                href="/dashboard/cart"
                aria-label="Shopping cart"
                className="p-2.5 rounded-xl bg-secondary/70 hover:bg-secondary text-foreground border border-border/50 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
              </Link>
            )}
            <Link href="/book" className="hidden sm:inline-flex shrink-0">
              <Button variant="primary" size="sm" className="font-semibold whitespace-nowrap">
                <Wrench className="w-3.5 h-3.5 shrink-0" />
                <span>Book Repair</span>
              </Button>
            </Link>
            <button
              type="button"
              className="p-2.5 rounded-xl bg-secondary/80 hover:bg-secondary text-foreground border border-border/60 transition-colors"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Full-Screen Drawer
          Rendered OUTSIDE <header> so the header's backdrop-filter never
          creates a containing block that clips `position: fixed`. */}
      {isMobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] lg:hidden flex flex-col bg-background text-foreground h-[100dvh] w-full overflow-hidden animate-in fade-in duration-200"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-border/60 shrink-0 bg-background">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              onClick={() => setIsMobileOpen(false)}
            >
              <Image
                src="/images/logo/ams-logo.png"
                alt="AMS Star Home Appliances"
                width={40}
                height={40}
                priority
                className="h-9 w-9 object-contain"
              />
              <span className="font-heading font-bold text-base text-foreground">
                AMS Star
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav className="flex-1 flex flex-col p-4 sm:p-6 gap-1.5 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "text-base font-semibold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-between",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-secondary"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}

            {user && (
              <div className="mt-3 pt-3 border-t border-border/50 grid grid-cols-2 gap-2.5">
                <Link
                  href="/dashboard/cart"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-secondary/60 hover:bg-secondary text-sm font-medium transition-colors"
                >
                  <ShoppingCart className="w-4 h-4 text-primary" />
                  <span>Cart</span>
                </Link>
                <Link
                  href="/dashboard/notifications"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-secondary/60 hover:bg-secondary text-sm font-medium transition-colors"
                >
                  <Bell className="w-4 h-4 text-primary" />
                  <span>Alerts</span>
                </Link>
              </div>
            )}

            <Link
              href="/book"
              onClick={() => setIsMobileOpen(false)}
              className="mt-4 block"
            >
              <Button variant="primary" size="lg" className="w-full shadow-lg">
                <Wrench className="w-4 h-4" />
                <span>Book Repair Now</span>
              </Button>
            </Link>
          </nav>

          {/* Drawer Footer (Auth) */}
          <div className="p-4 sm:p-6 border-t border-border/60 bg-muted/30 shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {isLoading ? (
              <div className="h-11 w-full rounded-xl bg-muted animate-pulse" />
            ) : user ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-base shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href={dashboardHref}
                    onClick={() => setIsMobileOpen(false)}
                    className="block"
                  >
                    <Button variant="outline" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full text-destructive hover:text-destructive"
                    onClick={() => {
                      logout();
                      setIsMobileOpen(false);
                    }}
                  >
                    Sign Out
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setIsMobileOpen(false)}
                  className="block"
                >
                  <Button variant="outline" size="default" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMobileOpen(false)}
                  className="block"
                >
                  <Button variant="default" size="default" className="w-full">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
