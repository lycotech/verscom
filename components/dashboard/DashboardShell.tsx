"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Building2, ExternalLink, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Subsidiaries", href: "/dashboard/subsidiaries", icon: Building2 },
];

function pageTitleFor(pathname: string): string {
  const match = navItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  return match?.name ?? "Dashboard";
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const isLoginPage = pathname === "/dashboard/login";

  const onLogout = () => {
    document.cookie = "verscom-admin-auth=; path=/; max-age=0";
    router.replace("/dashboard/login");
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9] md:flex">
      {/* Mobile topbar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0a192f] text-white">
        <span className="font-serif font-bold text-lg tracking-tight">
          VERSCOM<span className="text-[#d4af37]">.</span>{" "}
          <span className="text-xs font-sans font-medium text-white/60 align-middle">CMS</span>
        </span>
        <button
          type="button"
          onClick={() => setSidebarOpen((v) => !v)}
          aria-label="Toggle sidebar"
          className="p-1.5"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "bg-[#0a192f] text-white w-64 shrink-0 flex-col md:flex md:sticky md:top-0 md:h-screen",
          sidebarOpen ? "flex" : "hidden"
        )}
      >
        <div className="hidden md:block px-6 py-7 border-b border-white/10">
          <Link href="/dashboard" className="font-serif font-bold text-xl tracking-tight">
            VERSCOM<span className="text-[#d4af37]">.</span>
          </Link>
          <p className="text-[10px] font-semibold tracking-[0.35em] uppercase text-white/50 mt-1">
            Content Manager
          </p>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors border-l-2",
                  isActive
                    ? "bg-white/10 border-[#d4af37] text-white"
                    : "border-transparent text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon size={17} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-5 border-t border-white/10 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ExternalLink size={17} />
            View Site
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <header className="hidden md:flex items-center justify-between px-8 py-5 bg-white border-b border-gray-200">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#d4af37]">
              Dashboard
            </p>
            <h1 className="font-serif text-xl font-bold text-[#0a192f]">{pageTitleFor(pathname)}</h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Admin session active
          </div>
        </header>

        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
