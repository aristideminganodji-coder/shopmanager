import SalesTabs from "./components/sales-tabs";

export default function SalesPage() {
  return (
    <div className="space-y-8">
      {/* En-tête de page */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Gestion des ventes
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Enregistrez vos ventes et consultez l&apos;historique des transactions
          de votre boutique.
        </p>
      </div>

      {/* Indication des données */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Mode démonstration : les données affichées dans ce module sont fictives.
      </div>

      {/* Onglets */}
      <SalesTabs />
    </div>
  );
}
