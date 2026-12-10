"use client";

import { useState } from "react";
import { ShoppingCart, History } from "lucide-react";

import NewSale from "./new-sale";
import SalesHistory from "./sales-history";

type SalesTab = "new-sale" | "history";

export default function SalesTabs() {
  const [activeTab, setActiveTab] = useState<SalesTab>("new-sale");

  return (
    <div className="space-y-6">
      {/* Navigation entre les deux onglets */}
      <div className="flex gap-6 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("new-sale")}
          className={`flex items-center gap-2 border-b-2 px-2 pb-3 text-sm font-medium transition ${
            activeTab === "new-sale"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <ShoppingCart size={18} />
          Nouvelle vente
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("history")}
          className={`flex items-center gap-2 border-b-2 px-2 pb-3 text-sm font-medium transition ${
            activeTab === "history"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <History size={18} />
          Historique des ventes
        </button>
      </div>

      {/* Contenu de l'onglet sélectionné */}
      {activeTab === "new-sale" ? <NewSale /> : <SalesHistory />}
    </div>
  );
}
