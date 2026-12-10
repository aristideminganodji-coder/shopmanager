import { Truck, UserCheck, ShoppingBag, Banknote } from "lucide-react";

import StatCard from "@/components/dashboard/stat-card";
import SuppliersTabs from "./components/suppliers-tabs";

export default function SuppliersPage() {
  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Gestion des fournisseurs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez vos fournisseurs et suivez les achats effectués auprès
            d&apos;eux.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Mode démonstration
        </div>
      </div>

      {/* Avertissement */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Les informations affichées sont fictives et servent uniquement à la
        présentation de l&apos;interface.
      </div>

      {/* Indicateurs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Fournisseurs enregistrés"
          value="32"
          description="Nombre total de fournisseurs"
          icon={Truck}
          iconColor="text-blue-600"
          iconBackground="bg-blue-100"
        />

        <StatCard
          title="Fournisseurs actifs"
          value="28"
          description="Fournisseurs disponibles"
          icon={UserCheck}
          iconColor="text-emerald-600"
          iconBackground="bg-emerald-100"
        />

        <StatCard
          title="Achats effectués"
          value="145"
          description="Nombre total de commandes"
          icon={ShoppingBag}
          iconColor="text-violet-600"
          iconBackground="bg-violet-100"
        />

        <StatCard
          title="Montant des achats"
          value="8 750 000 FCFA"
          description="Valeur totale des achats"
          icon={Banknote}
          iconColor="text-amber-600"
          iconBackground="bg-amber-100"
        />
      </div>

      {/* Onglets */}
      <SuppliersTabs />
    </div>
  );
}
