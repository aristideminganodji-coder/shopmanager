"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store, X } from "lucide-react";
import { navigationItems } from "@/lib/constants/navigation";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col bg-[#172554] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-20 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
            <Store size={23} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">ShopManager</h1>
            <p className="text-xs text-blue-200">Gestion de boutique</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le menu"
          className="rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden"
        >
          <X size={21} />
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
        {navigationItems.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                      isActive
                        ? "bg-blue-600 font-semibold text-white"
                        : "text-blue-100 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={19} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-4">
        <p className="text-xs text-blue-200">ShopManager</p>
        <p className="mt-1 text-xs text-blue-300">Version 1.0.0</p>
      </div>
    </aside>
  );
}
