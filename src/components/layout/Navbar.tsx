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
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { Bell, Menu, ShoppingCart, User, Wrench, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isDashboard = pathname.startsWith("/dashboard");
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null; // Admin has its own layout

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Shop", href: "/shop" },
    { label: "Offers", href: "/offers" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
  href="/"
  className="flex items-center gap-3"
>
  <Image
    src="/images/logo/ams-logo.png"
    alt="AMS Star Home Appliances"
    width={50}
    height={50}
    priority
  />
</Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/book">
            <Button variant="default" className="font-medium bg-primary text-primary-foreground hover:bg-primary/90">
              Book Repair
            </Button>
          </Link>
          
          {isLoading ? (
            <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard/cart" className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
                <ShoppingCart className="w-5 h-5" />
              </Link>
              <Link href="/dashboard/notifications" className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
                <Bell className="w-5 h-5" />
              </Link>
              <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <button className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-medium hover:ring-2 hover:ring-primary transition">
      {user.name.charAt(0).toUpperCase()}
    </button>
  </DropdownMenuTrigger>

  <DropdownMenuContent align="end" className="w-56">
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
      className="text-red-600 focus:text-red-600 cursor-pointer"
    >
      <LogOut className="mr-2 h-4 w-4" />
      Logout
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
            </div>
          ) : (
            <Link href="/login">
              <Button variant="ghost" className="font-medium">Sign In</Button>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm md:hidden flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <Link
  href="/"
  className="flex items-center gap-3"
  onClick={() => setIsMobileOpen(false)}
>
  <Image
    src="/images/logo/ams-logo.png"
    alt="AMS Star Home Appliances"
    width={50}
    height={50}
    priority
  />
</Link>
            <button onClick={() => setIsMobileOpen(false)} className="p-2">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="flex flex-col p-4 gap-4 flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-lg font-medium py-2 border-b border-border/50"
              >
                {link.label}
              </Link>
            ))}
            
            <Link href="/book" onClick={() => setIsMobileOpen(false)}>
              <Button className="w-full mt-4 py-6 text-lg">Book Repair Now</Button>
            </Link>
          </nav>
          
          <div className="p-4 border-t bg-muted/30">
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link href={user.role === "ADMIN" ? "/admin" : "/dashboard"} onClick={() => setIsMobileOpen(false)}>
                    <Button variant="outline" className="w-full">Dashboard</Button>
                  </Link>
                  <Button variant="outline" onClick={() => { logout(); setIsMobileOpen(false); }}>Sign Out</Button>
                </div>
              </div>
            ) : (
              <Link href="/login" onClick={() => setIsMobileOpen(false)}>
                <Button variant="outline" className="w-full py-6 text-lg">Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
