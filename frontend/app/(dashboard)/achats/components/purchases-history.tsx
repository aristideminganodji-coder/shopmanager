import { Search, Eye, CalendarDays } from "lucide-react";

export default function PurchasesHistory() {
  return (
    <div className="space-y-5">
      {/* En-tête */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Historique des achats
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Retrouvez et consultez vos différents approvisionnements.
        </p>
      </div>

      {/* Recherche et filtres */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            placeholder="Rechercher par référence ou fournisseur..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          <CalendarDays size={17} />
          Toutes les dates
        </button>
      </div>

      {/* Tableau */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="font-semibold text-slate-900">Derniers achats</h3>
          <p className="mt-1 text-xs text-slate-500">
            Données fictives de démonstration
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Référence</th>
                <th className="px-5 py-3 font-medium">Fournisseur</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Montant</th>
                <th className="px-5 py-3 font-medium">Statut</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-900">
                  ACH-DEMO-001
                </td>
                <td className="px-5 py-4 text-slate-600">
                  Grossiste alimentaire
                </td>
                <td className="px-5 py-4 text-slate-600">02/12/2026</td>
                <td className="px-5 py-4 font-medium text-slate-900">
                  250 000 FCFA
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    Payé
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    aria-label="Consulter l'achat"
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-900">
                  ACH-DEMO-002
                </td>
                <td className="px-5 py-4 text-slate-600">
                  Distributeur général
                </td>
                <td className="px-5 py-4 text-slate-600">03/12/2026</td>
                <td className="px-5 py-4 font-medium text-slate-900">
                  150 000 FCFA
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                    Partiel
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    aria-label="Consulter l'achat"
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-900">
                  ACH-DEMO-003
                </td>
                <td className="px-5 py-4 text-slate-600">Fournisseur local</td>
                <td className="px-5 py-4 text-slate-600">04/12/2026</td>
                <td className="px-5 py-4 font-medium text-slate-900">
                  85 000 FCFA
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                    En attente
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    aria-label="Consulter l'achat"
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
