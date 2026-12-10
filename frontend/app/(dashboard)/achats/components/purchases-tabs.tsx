"use client";

import { useState } from "react";
import { ClipboardList, Plus } from "lucide-react";

import PurchasesHistory from "./purchases-history";
import NewPurchase from "./new-purchase";

type ActiveTab = "history" | "new";

export default function PurchasesTabs() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("history");

  return (
    <div className="space-y-5">
      {/* Navigation entre les deux vues */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "history"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <ClipboardList size={17} />
            Historique
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("new")}
            className={`flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "new"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Plus size={17} />
            Nouvel achat
          </button>
        </div>
      </div>

      {/* Contenu de l'onglet actif */}
      {activeTab === "history" ? (
        <PurchasesHistory />
      ) : (
        <NewPurchase onCancel={() => setActiveTab("history")} />
      )}
    </div>
  );
}
