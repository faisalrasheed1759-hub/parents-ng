"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, Bell, ChevronDown, User } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { NAV_CATEGORIES } from "@/lib/constants";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <span className="text-2xl">👶</span>
              <span className="text-xl font-bold text-text-primary">
                Parents<span className="text-primary">.ng</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_CATEGORIES.map((cat) => (
                <div
                  key={cat.name}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(cat.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={cat.href}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-text-secondary hover:text-primary rounded-lg hover:bg-surface transition-colors"
                  >
                    {cat.name}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </Link>
                  {openDropdown === cat.name && (
                    <div className="absolute top-full left-0 mt-1 w-56 rounded-xl border border-border bg-white shadow-elevated p-2 animate-fade-in">
                      {cat.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-3 py-2.5 text-sm text-text-secondary hover:text-primary hover:bg-surface rounded-lg transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/schools"
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-text-secondary bg-surface border border-border rounded-full hover:bg-border transition-colors"
            >
              <Search className="h-4 w-4" />
              <span>Search schools...</span>
            </Link>

            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </Button>

            <Link href="/auth/login">
              <Button variant="ghost" size="icon" aria-label="Account">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            <Link href="/auth/register" className="hidden sm:block">
              <Button size="sm">Join Free</Button>
            </Link>

            <button
              className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {NAV_CATEGORIES.map((cat) => (
              <div key={cat.name}>
                <Link
                  href={cat.href}
                  className="block px-3 py-2.5 text-sm font-medium text-text-primary rounded-lg hover:bg-surface"
                  onClick={() => setMobileOpen(false)}
                >
                  {cat.name}
                </Link>
                <div className="ml-4 space-y-0.5">
                  {cat.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block px-3 py-2 text-sm text-text-secondary hover:text-primary rounded-lg"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-3 border-t border-border">
              <Link href="/auth/register" onClick={() => setMobileOpen(false)}>
                <Button className="w-full">Join Parents.ng Free</Button>
              </Link>
              <Link href="/auth/login" className="block mt-2" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" className="w-full">Sign In</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
