"use client";

import { Bell, LogOut, Menu, Search, UserCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/lib/constants/navigation";
import type { AuthUser } from "@/lib/auth";
import { roleLabels } from "@/lib/auth";

interface HeaderProps {
  currentUser: AuthUser;
  onMenuClick: () => void;
  onLogout: () => void;
}

export default function Header({
  currentUser,
  onMenuClick,
  onLogout,
}: HeaderProps) {
  const pathname = usePathname();

  // Recherche de la rubrique correspondant à l'URL actuelle
  const currentItem = navigationItems
    .flatMap((section) => section.items)
    .find(
      (item) =>
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(`${item.href}/`)),
    );

  const pageTitle = currentItem?.label ?? "Tableau de bord";

  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Ouvrir le menu"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-slate-800">{pageTitle}</h2>
          <p className="hidden text-sm text-slate-500 sm:block">
            Gestion de votre boutique
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-5">
        <button
          type="button"
          aria-label="Rechercher"
          className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 sm:block"
        >
          <Search size={20} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="hidden h-9 w-px bg-slate-200 sm:block" />

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            <UserCircle size={25} />
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {currentUser.full_name}
            </p>
            <p className="text-xs text-slate-500">
              {roleLabels[currentUser.role]}
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            aria-label="Se déconnecter"
            title="Se déconnecter"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-red-600"
          >
            <LogOut size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}
