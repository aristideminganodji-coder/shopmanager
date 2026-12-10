import { Package, Banknote, AlertTriangle, XCircle } from "lucide-react";

import StatCard from "@/components/dashboard/stat-card";
import StockTabs from "./components/stock-tabs";

export default function StockPage() {
  return (
    <div className="space-y-8">
      {/* En-tête de la page */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Gestion du stock
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Suivez les quantités disponibles et les mouvements de stock.
          </p>
        </div>

        <span className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          Mode démonstration
        </span>
      </div>

      {/* Indication des données */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Les chiffres affichés sont fictifs et servent uniquement à la
        présentation de l&apos;interface.
      </div>

      {/* Indicateurs statistiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Produits référencés"
          value="128"
          description="Nombre total de références"
          icon={Package}
          iconColor="text-blue-600"
          iconBackground="bg-blue-50"
        />

        <StatCard
          title="Valeur du stock"
          value="4 850 000 FCFA"
          description="Valeur indicative des marchandises"
          icon={Banknote}
          iconColor="text-green-600"
          iconBackground="bg-green-50"
        />

        <StatCard
          title="Stock faible"
          value="12"
          description="Produits à réapprovisionner"
          icon={AlertTriangle}
          iconColor="text-orange-600"
          iconBackground="bg-orange-50"
        />

        <StatCard
          title="Rupture de stock"
          value="05"
          description="Produits indisponibles"
          icon={XCircle}
          iconColor="text-red-600"
          iconBackground="bg-red-50"
        />
      </div>
      {/* Navigation et contenu des onglets */}
      <StockTabs />
    </div>
  );
}
