"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconHome,
  IconProjects,
  IconUser,
  IconSettings,
  IconChevronRight,
  IconMessage,
  IconChart,
  IconHelp,
  IconCreditCard,
  IconLogs,
} from "./icons";
import React from "react";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-[240px] lg:shrink-0 border-r border-white/10 bg-white/5 backdrop-blur-xl">
      {/* Logo */}
      <div className="h-16 px-5 flex items-center text-sm font-semibold text-white">
        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-lg font-bold">
          Dashboards
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-8 text-sm overflow-y-auto">
        {/* Main Section */}
        <Section title="Main">
          <NavItem
            href="/"
            label="Overview"
            icon={<IconHome />}
            active={pathname === "/"}
          />
          <NavItem
            href="/projects"
            label="Projects"
            icon={<IconProjects />}
            badge="12"
            active={pathname === "/projects"}
          />
          <NavItem
            href="/analytics"
            label="Analytics"
            icon={<IconChart />}
            active={pathname === "/analytics"}
          />
        </Section>

        {/* User Section */}
        <Section title="User">
          <NavItem
            href="/profile"
            label="User Profile"
            icon={<IconUser />}
            active={pathname === "/profile"}
          />
          <NavItem
            href="/messages"
            label="Messages"
            icon={<IconMessage />}
            badge="5"
            active={pathname === "/messages"}
          />
        </Section>

        {/* System Section */}
        <Section title="System">
          <NavItem
            href="/billing"
            label="Billing"
            icon={<IconCreditCard />}
            active={pathname === "/billing"}
          />
          <NavItem
            href="/settings"
            label="Settings"
            icon={<IconSettings />}
            active={pathname === "/settings"}
          />
          <NavItem
            href="/logs"
            label="Logs"
            icon={<IconLogs />}
            active={pathname === "/logs"}
          />
          <NavItem
            href="/support"
            label="Support"
            icon={<IconHelp />}
            active={pathname === "/support"}
          />
        </Section>
      </nav>

      {/* Upgrade Plan */}
      <div className="mt-auto p-4">
        <a
          href="#"
          className="group flex items-center justify-between rounded-xl p-3 text-xs text-white/70 border border-white/10 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 transition-all"
        >
          <span>Upgrade plan</span>
          <IconChevronRight
            className="transition-transform group-hover:translate-x-1"
            size={16}
          />
        </a>
      </div>
    </aside>
  );
}

/* Section Component */
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="px-2 pb-2 text-white/50 text-xs uppercase tracking-wider">
        {title}
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

/* NavItem Component */
function NavItem({
  href,
  label,
  icon,
  active,
  badge,
}: {
  href: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white border border-white/20"
          : "text-white/70 hover:bg-white/10"
      }`}
    >
      <span className="text-white/60">{icon}</span>
      <span className="flex-1">{label}</span>
      {badge && (
        <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-500 px-1.5 text-[10px] font-semibold text-white">
          {badge}
        </span>
      )}
    </Link>
  );
}

export default Sidebar;