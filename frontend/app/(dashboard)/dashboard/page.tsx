import {
  Banknote,
  ShoppingCart,
  Package,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";

import StatCard from "@/components/dashboard/stat-card";

const recentSales = [
  {
    id: "VTE-001",
    customer: "Jean Dupont",
    date: "26/11/2026",
    amount: "45 000 FCFA",
    status: "Payée",
  },
  {
    id: "VTE-002",
    customer: "Marie Claire",
    date: "26/11/2026",
    amount: "28 500 FCFA",
    status: "Payée",
  },
  {
    id: "VTE-003",
    customer: "Paul Martin",
    date: "26/11/2026",
    amount: "62 000 FCFA",
    status: "Crédit",
  },
  {
    id: "VTE-004",
    customer: "Pierre André",
    date: "26/11/2026",
    amount: "17 500 FCFA",
    status: "Payée",
  },
];

const lowStockProducts = [
  { name: "Sucre 1 kg", quantity: 3 },
  { name: "Huile végétale 1 L", quantity: 2 },
  { name: "Savon de ménage", quantity: 4 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* En-tête de page */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="mt-1 text-sm text-slate-500">
            Voici un aperçu de l&apos;activité de votre boutique.
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
          Jeudi 26 novembre 2026
        </div>
      </div>

      {/* Indication des données */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Mode démonstration : les chiffres affichés sont fictifs.
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Chiffre d'affaires"
          value="153 000 FCFA"
          description="Encaissements du jour"
          icon={Banknote}
          iconColor="text-green-600"
          iconBackground="bg-green-50"
        />

        <StatCard
          title="Ventes du jour"
          value="24"
          description="Transactions enregistrées"
          icon={ShoppingCart}
          iconColor="text-blue-600"
          iconBackground="bg-blue-50"
        />

        <StatCard
          title="Produits en stock"
          value="1 248"
          description="Références disponibles"
          icon={Package}
          iconColor="text-violet-600"
          iconBackground="bg-violet-50"
        />

        <StatCard
          title="Alertes de stock"
          value="08"
          description="Produits à réapprovisionner"
          icon={AlertTriangle}
          iconColor="text-orange-600"
          iconBackground="bg-orange-50"
        />
      </div>

      {/* Activité et alertes */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Dernières ventes */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="font-semibold text-slate-900">Dernières ventes</h2>
              <p className="mt-1 text-xs text-slate-500">
                Les dernières transactions de la boutique
              </p>
            </div>

            <button
              type="button"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Voir tout
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Référence</th>
                  <th className="px-5 py-4 font-medium">Client</th>
                  <th className="px-5 py-4 font-medium">Montant</th>
                  <th className="px-5 py-4 font-medium">Statut</th>
                  <th className="px-5 py-4 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {recentSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                      {sale.id}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {sale.customer}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                      {sale.amount}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          sale.status === "Payée"
                            ? "bg-green-50 text-green-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        {sale.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        aria-label={`Actions pour ${sale.id}`}
                        className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Alertes de stock */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Stock faible</h2>

              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                3 alertes
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              Produits nécessitant un réapprovisionnement
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {lowStockProducts.map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between gap-3 p-5"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {product.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Stock restant</p>
                </div>

                <span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">
                  {product.quantity} unités
                </span>
              </div>
            ))}
          </div>

          <div className="p-5">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Consulter le stock
              <ArrowUpRight size={16} />
            </button>
          </div>
        </section>
      </div>

      {/* Résumé supplémentaire */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <ArrowUpRight size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Encaissements du jour</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                153 000 FCFA
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
              <ArrowDownRight size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Ventes à crédit</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                62 000 FCFA
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
