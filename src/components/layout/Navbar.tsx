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
  Wrench
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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

  if (isAdmin) return null; // Admin has its own layout

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Shop", href: "/shop" },
    { label: "Offers", href: "/offers" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/50 shadow-sm py-3"
          : "bg-transparent border-b border-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 group transition-transform duration-300 hover:scale-105"
        >
          <div className="relative flex items-center justify-center">
            <Image
              src="/images/logo/ams-logo.png"
              alt="AMS Star Home Appliances"
              width={48}
              height={48}
              priority
              className="h-10 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-secondary/40 dark:bg-slate-900/40 p-1.5 rounded-full border border-border/40 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
                  isActive
                    ? "bg-background text-primary shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/book">
            <Button variant="primary" size="default" className="font-semibold shadow-md">
              <Wrench className="w-4 h-4 mr-1" />
              Book Repair
            </Button>
          </Link>
          
          {isLoading ? (
            <div className="w-9 h-9 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/cart"
                className="relative p-2.5 rounded-full bg-secondary/50 hover:bg-secondary text-foreground transition-colors border border-border/40"
              >
                <ShoppingCart className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/notifications"
                className="relative p-2.5 rounded-full bg-secondary/50 hover:bg-secondary text-foreground transition-colors border border-border/40"
              >
                <Bell className="w-4 h-4" />
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="w-9 h-9 rounded-full bg-primary/10 text-primary border border-primary/30 flex items-center justify-center font-bold hover:ring-2 hover:ring-primary/40 transition">
                    {user.name.charAt(0).toUpperCase()}
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl border-border/60">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-semibold">{user.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {user.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem asChild>
                    <Link href={user.role === "ADMIN" ? "/admin" : "/dashboard"}>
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
            <Link href="/login">
              <Button variant="ghost" size="default" className="font-medium">
                Sign In
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2.5 rounded-xl bg-secondary/60 text-foreground border border-border/40"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-2xl md:hidden flex flex-col transition-all">
          <div className="flex items-center justify-between p-5 border-b border-border/50">
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={() => setIsMobileOpen(false)}
            >
              <Image
                src="/images/logo/ams-logo.png"
                alt="AMS Star Home Appliances"
                width={44}
                height={44}
                priority
              />
            </Link>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-2 rounded-full bg-secondary text-foreground"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="flex flex-col p-6 gap-3 flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-lg font-semibold py-3 px-4 rounded-xl hover:bg-secondary transition-colors border-b border-border/30"
              >
                {link.label}
              </Link>
            ))}
            
            <Link href="/book" onClick={() => setIsMobileOpen(false)} className="mt-4">
              <Button variant="primary" size="xl" className="w-full text-lg shadow-lg">
                <Wrench className="w-5 h-5 mr-2" />
                Book Repair Now
              </Button>
            </Link>
          </nav>
          
          <div className="p-6 border-t border-border/50 bg-muted/20">
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Link href={user.role === "ADMIN" ? "/admin" : "/dashboard"} onClick={() => setIsMobileOpen(false)}>
                    <Button variant="outline" className="w-full">Dashboard</Button>
                  </Link>
                  <Button variant="outline" onClick={() => { logout(); setIsMobileOpen(false); }}>Sign Out</Button>
                </div>
              </div>
            ) : (
              <Link href="/login" onClick={() => setIsMobileOpen(false)}>
                <Button variant="outline" size="lg" className="w-full text-base">Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

