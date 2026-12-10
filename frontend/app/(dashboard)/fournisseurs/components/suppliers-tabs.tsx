"use client";

import { useState } from "react";
import { LayoutDashboard, Users, ShoppingBag } from "lucide-react";

import SuppliersOverview from "./suppliers-overview";
import SuppliersList from "./suppliers-list";
import SuppliersHistory from "./suppliers-history";

type Tab = "overview" | "list" | "history";

const tabs = [
  {
    id: "overview" as Tab,
    label: "Vue générale",
    icon: LayoutDashboard,
  },
  {
    id: "list" as Tab,
    label: "Fournisseurs",
    icon: Users,
  },
  {
    id: "history" as Tab,
    label: "Historique des achats",
    icon: ShoppingBag,
  },
];

export default function SuppliersTabs() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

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
                className={`flex items-center gap-2 border-b-2 px-2 pb-3 text-sm font-medium transition-colors ${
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

      {/* Contenu des onglets */}
      <div>
        {activeTab === "overview" && <SuppliersOverview />}
        {activeTab === "list" && <SuppliersList />}
        {activeTab === "history" && <SuppliersHistory />}
      </div>
    </div>
  );
}
