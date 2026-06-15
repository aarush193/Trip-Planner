"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, User, Menu, X, LogOut } from "lucide-react";
import { useTripContext } from "@/context/TripContext";

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { trips, user, userProfile, handleSignOut } = useTripContext();

  const displayName =
    userProfile?.display_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Account";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/planner", label: "Planner" },
    { href: "/trips", label: `My Trips${trips.length > 0 ? ` (${trips.length})` : ""}` },
    { href: "/destinations", label: "Destinations" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Mark */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-7 h-7 text-[#0F172A] transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="16" cy="11" r="6" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="11.5" cy="19.5" r="6" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="20.5" cy="19.5" r="6" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          <span className="font-display font-bold text-lg tracking-tight text-[#0F172A]">
            TripPlanner
          </span>
        </Link>

        {/* Desktop Center Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#F4F7F9] text-[#0F172A] font-semibold"
                    : "text-slate-600 hover:text-[#0F172A] hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Icon Controls */}
        <div className="hidden sm:flex items-center gap-2">
          <Link
            href="/destinations"
            aria-label="Explore destinations"
            title="Explore destinations"
            className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-[#F4F7F9] text-slate-700 flex items-center justify-center transition-colors"
          >
            <Globe className="w-4 h-4" />
          </Link>

          {user ? (
            <div className="flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full border border-slate-200 bg-white">
              <span className="text-xs font-semibold text-[#0F172A] max-w-[110px] truncate">
                {displayName}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                title="Sign out"
                aria-label="Sign out"
                className="w-7 h-7 rounded-full hover:bg-slate-100 text-slate-500 hover:text-rose-600 flex items-center justify-center transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              aria-label="Sign in"
              title="Sign in"
              className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-[#F4F7F9] text-slate-700 flex items-center justify-center transition-colors"
            >
              <User className="w-4 h-4" />
            </Link>
          )}

          <Link
            href="/planner"
            className="ml-1 px-4 py-2 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold transition-colors shadow-xs"
          >
            Open Planner
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          className="md:hidden w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 flex items-center justify-center hover:bg-slate-50 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1.5 animate-fade-in">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#F4F7F9] text-[#0F172A] font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-3">
            {user ? (
              <>
                <span className="text-xs font-semibold text-slate-700 truncate">{displayName}</span>
                <button
                  type="button"
                  onClick={() => {
                    handleSignOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-800"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 py-2.5 rounded-full border border-slate-200 text-center text-xs font-semibold text-[#0F172A]"
              >
                Sign in
              </Link>
            )}
            <Link
              href="/planner"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-full bg-[#3B6E8C] text-center text-xs font-semibold text-white"
            >
              Open Planner
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
