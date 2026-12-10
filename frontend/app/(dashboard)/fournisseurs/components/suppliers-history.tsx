"use client";

import { useMemo, useState } from "react";
import { Search, ShoppingBag, Wallet, Clock, Receipt } from "lucide-react";
import { useSuppliers } from "@/contexts/suppliers-context";

function formatFCFA(amount: number) {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}

function formatDate(date: string) {
  if (!date) return "—";

  const parsedDate = new Date(`${date}T00:00:00`);

  return Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString("fr-FR");
}

export default function SuppliersHistory() {
  const { suppliers, purchases } = useSuppliers();

  const [supplierId, setSupplierId] = useState("all");
  const [search, setSearch] = useState("");

  // Filtrer les achats selon le fournisseur et la recherche.
  const filteredPurchases = useMemo(() => {
    return purchases.filter((purchase) => {
      const matchesSupplier =
        supplierId === "all" || String(purchase.supplierId) === supplierId;

      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        purchase.reference.toLowerCase().includes(searchValue) ||
        purchase.supplierName.toLowerCase().includes(searchValue) ||
        purchase.invoiceReference.toLowerCase().includes(searchValue);

      return matchesSupplier && matchesSearch;
    });
  }, [purchases, supplierId, search]);

  // Calculer les indicateurs de l'historique filtré.
  const statistics = useMemo(() => {
    return filteredPurchases.reduce(
      (result, purchase) => ({
        total: result.total + purchase.total,
        paid: result.paid + purchase.amountPaid,
        remaining: result.remaining + purchase.remainingAmount,
      }),
      { total: 0, paid: 0, remaining: 0 },
    );
  }, [filteredPurchases]);

  function getPaymentStyle(status: string) {
    switch (status) {
      case "Payé":
        return "bg-green-100 text-green-700";
      case "Partiel":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-red-100 text-red-700";
    }
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Historique des achats par fournisseur
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Consultez les achats et les paiements effectués auprès de vos
          fournisseurs.
        </p>
      </div>

      {/* Filtres */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="historySupplier"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Filtrer par fournisseur
          </label>

          <select
            id="historySupplier"
            value={supplierId}
            onChange={(event) => setSupplierId(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="all">Tous les fournisseurs</option>

            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="purchaseSearch"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Rechercher un achat
          </label>

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="purchaseSearch"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Référence, fournisseur, facture..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Indicateurs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
              <ShoppingBag size={20} />
            </div>
            <p className="text-sm text-slate-500">Nombre d&apos;achats</p>
          </div>
          <p className="mt-3 text-xl font-bold text-slate-900">
            {filteredPurchases.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600">
              <Receipt size={20} />
            </div>
            <p className="text-sm text-slate-500">Montant total</p>
          </div>
          <p className="mt-3 text-lg font-bold text-slate-900">
            {formatFCFA(statistics.total)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-2 text-green-600">
              <Wallet size={20} />
            </div>
            <p className="text-sm text-slate-500">Montant payé</p>
          </div>
          <p className="mt-3 text-lg font-bold text-green-700">
            {formatFCFA(statistics.paid)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
              <Clock size={20} />
            </div>
            <p className="text-sm text-slate-500">Solde restant</p>
          </div>
          <p className="mt-3 text-lg font-bold text-amber-700">
            {formatFCFA(statistics.remaining)}
          </p>
        </div>
      </div>

      {/* Tableau des achats */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h3 className="font-semibold text-slate-900">Liste des achats</h3>
          <p className="mt-1 text-xs text-slate-500">
            {filteredPurchases.length} achat(s) trouvé(s)
          </p>
        </div>

        {filteredPurchases.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <ShoppingBag size={35} className="mx-auto text-slate-300" />
            <p className="mt-3 font-medium text-slate-700">
              Aucun achat trouvé
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Les achats enregistrés apparaîtront ici.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Référence</th>
                  <th className="px-5 py-4 font-medium">Fournisseur</th>
                  <th className="px-5 py-4 font-medium">Date</th>
                  <th className="px-5 py-4 font-medium">Produits</th>
                  <th className="px-5 py-4 font-medium">Total</th>
                  <th className="px-5 py-4 font-medium">Payé</th>
                  <th className="px-5 py-4 font-medium">Restant</th>
                  <th className="px-5 py-4 font-medium">Paiement</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredPurchases.map((purchase) => (
                  <tr
                    key={purchase.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-blue-600">
                      {purchase.reference}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {purchase.supplierName}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(purchase.purchaseDate)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {purchase.items.length}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                      {formatFCFA(purchase.total)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-green-700">
                      {formatFCFA(purchase.amountPaid)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-amber-700">
                      {formatFCFA(purchase.remainingAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getPaymentStyle(purchase.paymentStatus)}`}
                      >
                        {purchase.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
