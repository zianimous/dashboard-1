"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";
import { IconSearch, IconBell } from "./icons";

export function Header({
  onToggleSidebar,
  breadcrumb,
}: {
  onToggleSidebar?: () => void;
  breadcrumb?: string;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <header className="h-16 flex items-center gap-3 px-4 lg:px-6 xl:px-10 border-b border-white/10 bg-white/5 backdrop-blur-xl shadow-md">
      {/* Mobile Toggle */}
      {!isAuthPage && (
        <button
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 hover:bg-white/10 transition-all text-white"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
      )}

      {/* Logo/Breadcrumb */}
      <div className="flex items-center gap-2">
        {isAuthPage ? (
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Dashboards
            </span>
          </Link>
        ) : (
          <>
            {/* Mobile Breadcrumb - Always show on mobile */}
            <div className="sm:hidden text-sm font-semibold text-white">
              {breadcrumb || "Overview"}
            </div>
            {/* Desktop Breadcrumb */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="text-sm text-white/60">Dashboards /</div>
              <div className="text-sm font-semibold text-white">
                {breadcrumb || "Overview"}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Right Section */}
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {isAuthPage ? (
          // Auth Page Header - Login/Register buttons
          <>
            <Link
              href="/login"
              className={`h-10 px-4 rounded-xl font-medium transition-all flex items-center justify-center leading-none ${
                pathname === "/login"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                  : "border border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className={`h-10 px-4 rounded-xl font-medium transition-all flex items-center justify-center leading-none ${
                pathname === "/register"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                  : "border border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              Sign Up
            </Link>
          </>
        ) : (
          // Dashboard Header - Search, Bell, New button
          <>
            {/* Search - Hidden on mobile, show on tablet+ */}
            <div className="hidden md:flex h-10 w-48 lg:w-64 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 text-sm shadow-inner">
              <IconSearch className="text-white/60" size={18} />
              <input
                placeholder="Search..."
                className="w-full bg-transparent text-white outline-none placeholder:text-white/50"
              />
            </div>

            {/* Mobile Search Icon */}
            <button className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 hover:bg-white/10 transition-all">
              <IconSearch className="text-white/70" size={18} />
            </button>

            {/* Bell */}
            <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 hover:bg-white/10 transition-all leading-none">
              <IconBell size={18} className="text-white/70" />
              <span className="absolute right-1 top-1 inline-block h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            </button>

            {/* New Button */}
            <Button className="h-10 px-3 sm:px-4 text-xs sm:text-sm bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all flex items-center justify-center leading-none">
              <span className="hidden sm:inline">+ New</span>
              <span className="sm:hidden">+</span>
            </Button>

            {/* User Profile/Login - Show on desktop only */}
            <div className="hidden sm:flex items-center">
              <Link
                href="/profile"
                className="h-10 px-4 rounded-xl font-medium border border-white/20 bg-white/5 text-white/70 hover:bg-white/10 transition-all text-sm flex items-center justify-center leading-none"
              >
                Profile
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;