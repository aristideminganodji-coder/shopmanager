"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Eye,
  X,
  CalendarDays,
  CreditCard,
  Banknote,
  Wallet,
  Receipt,
} from "lucide-react";

type PaymentStatus = "Payé" | "Partiellement payé" | "Crédit";
type PaymentMethod = "Espèces" | "Mobile Money" | "Crédit";

interface PurchaseItem {
  name: string;
  quantity: number;
  unitPrice: number;
}

interface ClientPurchase {
  id: number;
  reference: string;
  clientName: string;
  date: string;
  items: PurchaseItem[];
  total: number;
  amountPaid: number;
  remaining: number;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
}

const demoPurchases: ClientPurchase[] = [
  {
    id: 1,
    reference: "VTE-DEMO-001",
    clientName: "Mahamat Ali",
    date: "2026-12-08",
    items: [
      { name: "Riz 5 kg", quantity: 2, unitPrice: 9500 },
      { name: "Huile végétale 1 L", quantity: 3, unitPrice: 1000 },
    ],
    total: 22000,
    amountPaid: 22000,
    remaining: 0,
    paymentMethod: "Espèces",
    status: "Payé",
  },
  {
    id: 2,
    reference: "VTE-DEMO-002",
    clientName: "Amina Hassan",
    date: "2026-12-08",
    items: [
      { name: "Sucre 1 kg", quantity: 10, unitPrice: 1000 },
      { name: "Jus de fruits", quantity: 4, unitPrice: 250 },
    ],
    total: 11000,
    amountPaid: 6000,
    remaining: 5000,
    paymentMethod: "Mobile Money",
    status: "Partiellement payé",
  },
  {
    id: 3,
    reference: "VTE-DEMO-003",
    clientName: "Abakar Moussa",
    date: "2026-12-07",
    items: [
      { name: "Riz 5 kg", quantity: 5, unitPrice: 9500 },
      { name: "Savon de ménage", quantity: 10, unitPrice: 300 },
    ],
    total: 50500,
    amountPaid: 0,
    remaining: 50500,
    paymentMethod: "Crédit",
    status: "Crédit",
  },
  {
    id: 4,
    reference: "VTE-DEMO-004",
    clientName: "Fatimé Saleh",
    date: "2026-12-06",
    items: [
      { name: "Huile végétale 1 L", quantity: 5, unitPrice: 1000 },
      { name: "Eau minérale", quantity: 12, unitPrice: 250 },
    ],
    total: 8000,
    amountPaid: 8000,
    remaining: 0,
    paymentMethod: "Espèces",
    status: "Payé",
  },
  {
    id: 5,
    reference: "VTE-DEMO-005",
    clientName: "Mahamat Ali",
    date: "2026-12-05",
    items: [
      { name: "Sucre 1 kg", quantity: 5, unitPrice: 1000 },
      { name: "Savon de ménage", quantity: 5, unitPrice: 300 },
    ],
    total: 6500,
    amountPaid: 3000,
    remaining: 3500,
    paymentMethod: "Crédit",
    status: "Partiellement payé",
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR").format(new Date(`${date}T00:00:00`));
}

function getStatusStyle(status: PaymentStatus) {
  switch (status) {
    case "Payé":
      return "bg-emerald-50 text-emerald-700";
    case "Partiellement payé":
      return "bg-amber-50 text-amber-700";
    case "Crédit":
      return "bg-red-50 text-red-700";
  }
}

export default function ClientsHistory() {
  const [purchases] = useState<ClientPurchase[]>(demoPurchases);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [methodFilter, setMethodFilter] = useState("Tous");
  const [selectedPurchase, setSelectedPurchase] =
    useState<ClientPurchase | null>(null);

  const filteredPurchases = useMemo(() => {
    return purchases.filter((purchase) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        purchase.clientName.toLowerCase().includes(searchValue) ||
        purchase.reference.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "Tous" || purchase.status === statusFilter;

      const matchesMethod =
        methodFilter === "Tous" || purchase.paymentMethod === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [purchases, search, statusFilter, methodFilter]);

  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + purchase.total,
    0,
  );

  const totalPaid = purchases.reduce(
    (sum, purchase) => sum + purchase.amountPaid,
    0,
  );

  const totalRemaining = purchases.reduce(
    (sum, purchase) => sum + purchase.remaining,
    0,
  );

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Historique des achats
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Consultez les achats et les paiements effectués par vos clients.
        </p>
      </div>

      {/* Indicateurs financiers */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Montant total des ventes</p>
            <ShoppingBag className="text-blue-600" size={20} />
          </div>
          <p className="mt-3 text-xl font-bold text-slate-900">
            {formatCurrency(totalPurchases)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {purchases.length} ventes enregistrées
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Montant déjà payé</p>
            <Banknote className="text-emerald-600" size={20} />
          </div>
          <p className="mt-3 text-xl font-bold text-emerald-700">
            {formatCurrency(totalPaid)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Somme des paiements reçus
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Reste à récupérer</p>
            <Wallet className="text-red-600" size={20} />
          </div>
          <p className="mt-3 text-xl font-bold text-red-700">
            {formatCurrency(totalRemaining)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Créances clients restantes
          </p>
        </div>
      </div>

      {/* Recherche et filtres */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="relative md:col-span-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Client ou référence de vente..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="Tous">Tous les statuts</option>
          <option value="Payé">Payé</option>
          <option value="Partiellement payé">Partiellement payé</option>
          <option value="Crédit">Crédit</option>
        </select>

        <select
          value={methodFilter}
          onChange={(event) => setMethodFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="Tous">Tous les modes de paiement</option>
          <option value="Espèces">Espèces</option>
          <option value="Mobile Money">Mobile Money</option>
          <option value="Crédit">Crédit</option>
        </select>
      </div>

      {/* Tableau des achats */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[1050px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Référence</th>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold">Payé</th>
              <th className="px-4 py-3 font-semibold">Reste</th>
              <th className="px-4 py-3 font-semibold">Paiement</th>
              <th className="px-4 py-3 font-semibold">Statut</th>
              <th className="px-4 py-3 text-right font-semibold">Détails</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredPurchases.map((purchase) => (
              <tr key={purchase.id} className="hover:bg-slate-50">
                <td className="px-4 py-4 font-medium text-blue-600">
                  {purchase.reference}
                </td>
                <td className="px-4 py-4 font-medium text-slate-900">
                  {purchase.clientName}
                </td>
                <td className="px-4 py-4 text-slate-600">
                  {formatDate(purchase.date)}
                </td>
                <td className="px-4 py-4 font-medium text-slate-900">
                  {formatCurrency(purchase.total)}
                </td>
                <td className="px-4 py-4 text-emerald-700">
                  {formatCurrency(purchase.amountPaid)}
                </td>
                <td className="px-4 py-4 text-red-700">
                  {formatCurrency(purchase.remaining)}
                </td>
                <td className="px-4 py-4 text-slate-600">
                  {purchase.paymentMethod}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                      purchase.status,
                    )}`}
                  >
                    {purchase.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedPurchase(purchase)}
                    aria-label={`Voir la vente ${purchase.reference}`}
                    className="rounded-md p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Eye size={17} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredPurchases.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center">
                  <Receipt className="mx-auto mb-2 text-slate-300" size={28} />
                  <p className="font-medium text-slate-700">
                    Aucun achat trouvé
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Modifiez votre recherche ou vos filtres.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-400">
        {filteredPurchases.length} résultat(s) sur {purchases.length} vente(s).
        Données fictives de démonstration.
      </p>

      {/* Détails d'une vente */}
      {selectedPurchase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Détails de la vente
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedPurchase.reference}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPurchase(null)}
                aria-label="Fermer"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 border-b border-slate-100 pb-5 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Client</p>
                <p className="mt-1 font-medium text-slate-900">
                  {selectedPurchase.clientName}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Date de la vente</p>
                <p className="mt-1 flex items-center gap-2 font-medium text-slate-900">
                  <CalendarDays size={16} className="text-slate-400" />
                  {formatDate(selectedPurchase.date)}
                </p>
              </div>
            </div>

            <div className="py-5">
              <h4 className="mb-3 font-semibold text-slate-900">
                Articles achetés
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="px-3 py-2 text-left">Article</th>
                      <th className="px-3 py-2 text-center">Qté</th>
                      <th className="px-3 py-2 text-right">Prix unitaire</th>
                      <th className="px-3 py-2 text-right">Sous-total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedPurchase.items.map((item, index) => (
                      <tr key={`${item.name}-${index}`}>
                        <td className="px-3 py-3 font-medium text-slate-800">
                          {item.name}
                        </td>
                        <td className="px-3 py-3 text-center text-slate-600">
                          {item.quantity}
                        </td>
                        <td className="px-3 py-3 text-right text-slate-600">
                          {formatCurrency(item.unitPrice)}
                        </td>
                        <td className="px-3 py-3 text-right font-medium text-slate-900">
                          {formatCurrency(item.quantity * item.unitPrice)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3 rounded-lg bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Montant total</span>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(selectedPurchase.total)}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Montant déjà payé</span>
                <span className="font-semibold text-emerald-700">
                  {formatCurrency(selectedPurchase.amountPaid)}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-sm">
                <span className="font-medium text-slate-700">
                  Reste à payer
                </span>
                <span className="font-bold text-red-700">
                  {formatCurrency(selectedPurchase.remaining)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <CreditCard size={17} />
                {selectedPurchase.paymentMethod}
              </div>

              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                  selectedPurchase.status,
                )}`}
              >
                {selectedPurchase.status}
              </span>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedPurchase(null)}
                className="rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
