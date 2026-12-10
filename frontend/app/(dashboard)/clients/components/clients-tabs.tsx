"use client";

import { useState } from "react";
import { LayoutDashboard, Users, History } from "lucide-react";
import ClientsOverview from "./clients-overview";
import ClientsList from "./clients-list";
import ClientsHistory from "./clients-history";

type ClientTab = "overview" | "list" | "history";

const tabs = [
  {
    id: "overview" as const,
    label: "Vue générale",
    icon: LayoutDashboard,
  },
  {
    id: "list" as const,
    label: "Liste des clients",
    icon: Users,
  },
  {
    id: "history" as const,
    label: "Historique des achats",
    icon: History,
  },
];

export default function ClientsTabs() {
  const [activeTab, setActiveTab] = useState<ClientTab>("overview");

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
                aria-current={isActive ? "page" : undefined}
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

      {/* Contenu des onglets */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        {activeTab === "overview" && <ClientsOverview />}
        {activeTab === "list" && <ClientsList />}
        {activeTab === "history" && <ClientsHistory />}
      </div>
    </div>
  );
}
