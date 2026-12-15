"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

const navItems = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Messages & Bookings", href: "/admin/messages", icon: Inbox },
  { label: "Blog & SEO", href: "/admin/blogs", icon: FileText },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({
  children,
  title = "Admin Console",
  subtitle,
  adminEmail,
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  dbConnected?: boolean;
  adminEmail?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#1E3838] text-white w-64">
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-3">
          <Image
            src="/images/nalvora-header-horizontal.png"
            alt="Nalvora Admin"
            width={150}
            height={44}
            className="h-9 w-auto object-contain brightness-110"
          />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-white/70 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1.5">
        {navItems.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                active
                  ? "bg-[#F17C53] text-white font-medium"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-4 py-2.5 text-xs text-[#F2DF8D] hover:bg-white/10 transition-colors"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span>View Live Website</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>{loggingOut ? "Signing out..." : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F5F0] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0">{SidebarContent}</aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="relative z-10">{SidebarContent}</div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-black/10 px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-[#1E3536] hover:bg-black/5"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-serif text-2xl text-[#1E3536] uppercase">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-[#526162] mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          <span className="hidden sm:inline-block text-xs px-3 py-1 bg-[#FAF5DC] text-[#1E3536] border border-[#1E3536]/15">
            {adminEmail || "Nalvora Admin Console"}
          </span>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1320px] w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
