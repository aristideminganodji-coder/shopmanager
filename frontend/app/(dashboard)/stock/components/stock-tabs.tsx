"use client";

import { useState } from "react";
import { LayoutDashboard, Package, ArrowLeftRight } from "lucide-react";

import StockOverview from "./stock-overview";
import StockList from "./stock-list";
import StockMovements from "./stock-movements";

type StockTab = "overview" | "products" | "movements";

const tabs = [
  {
    id: "overview" as const,
    label: "Vue générale",
    icon: LayoutDashboard,
  },
  {
    id: "products" as const,
    label: "Liste des produits",
    icon: Package,
  },
  {
    id: "movements" as const,
    label: "Mouvements de stock",
    icon: ArrowLeftRight,
  },
];

export default function StockTabs() {
  const [activeTab, setActiveTab] = useState<StockTab>("overview");

  return (
    <div className="space-y-6">
      {/* Navigation des onglets */}
      <div className="overflow-x-auto border-b border-slate-200">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 border-b-2 px-2 py-4 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenu de l'onglet actif */}
      {activeTab === "overview" && <StockOverview />}
      {activeTab === "products" && <StockList />}
      {activeTab === "movements" && <StockMovements />}
    </div>
  );
}
