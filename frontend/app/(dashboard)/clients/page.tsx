import { Users, UserCheck, CreditCard, Banknote } from "lucide-react";

import StatCard from "@/components/dashboard/stat-card";
import ClientsTabs from "./components/clients-tabs";

export default function ClientsPage() {
  return (
    <div className="space-y-6">
      {/* En-tête de la page */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Gestion des clients
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Gérez vos clients, consultez leurs achats et suivez leurs crédits.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Mode démonstration
        </div>
      </div>

      {/* Indication des données */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Les informations affichées sont fictives et servent uniquement à la
        présentation de l&apos;interface.
      </div>

      {/* Indicateurs statistiques */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Clients enregistrés"
          value="156"
          description="Nombre total de clients"
          icon={Users}
          iconColor="text-blue-600"
          iconBackground="bg-blue-100"
        />

        <StatCard
          title="Clients actifs"
          value="142"
          description="Clients ayant effectué des achats"
          icon={UserCheck}
          iconColor="text-emerald-600"
          iconBackground="bg-emerald-100"
        />

        <StatCard
          title="Clients avec crédit"
          value="18"
          description="Clients ayant un solde à payer"
          icon={CreditCard}
          iconColor="text-amber-600"
          iconBackground="bg-amber-100"
        />

        <StatCard
          title="Créances clients"
          value="750 000 FCFA"
          description="Montant total restant à récupérer"
          icon={Banknote}
          iconColor="text-violet-600"
          iconBackground="bg-violet-100"
        />
      </div>

      {/* Contenu du module */}
      <ClientsTabs />
    </div>
  );
}
