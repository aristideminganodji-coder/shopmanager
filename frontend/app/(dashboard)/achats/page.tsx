import { ShoppingBag, PackageCheck, Clock3, Truck } from "lucide-react";

import StatCard from "@/components/dashboard/stat-card";
import PurchasesTabs from "./components/purchases-tabs";

export default function AchatsPage() {
  return (
    <div className="space-y-6">
      {/* En-tête de la page */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Gestion des achats
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Gérez vos approvisionnements et suivez vos achats.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Mode démonstration
        </div>
      </div>

      {/* Indicateurs statistiques */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Achats du mois"
          value="1 250 000 FCFA"
          description="Montant total des achats"
          icon={ShoppingBag}
          iconColor="text-blue-600"
          iconBackground="bg-blue-100"
        />

        <StatCard
          title="Nombre d'achats"
          value="24"
          description="Achats enregistrés ce mois"
          icon={PackageCheck}
          iconColor="text-emerald-600"
          iconBackground="bg-emerald-100"
        />

        <StatCard
          title="Achats en attente"
          value="350 000 FCFA"
          description="Montant restant à payer"
          icon={Clock3}
          iconColor="text-amber-600"
          iconBackground="bg-amber-100"
        />

        <StatCard
          title="Fournisseurs"
          value="12"
          description="Fournisseurs actifs"
          icon={Truck}
          iconColor="text-violet-600"
          iconBackground="bg-violet-100"
        />
      </div>

      {/* Contenu du module */}
      <PurchasesTabs />
    </div>
  );
}
