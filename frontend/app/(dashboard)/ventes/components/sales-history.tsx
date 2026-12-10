"use client";

import { useMemo, useState } from "react";
import {
  Search,
  History,
  Eye,
  X,
  CalendarDays,
  ReceiptText,
  Banknote,
  UserRound,
} from "lucide-react";
import SaleReceipt from "../../../../components/sales/sale-receipt";

// Statuts possibles d'une vente.
type SaleStatus = "paid" | "credit";

// Structure d'une vente.
interface Sale {
  id: number;
  reference: string;
  client: string;
  phone: string;
  date: string;
  amount: number;
  received: number;
  remaining: number;
  paymentMethod: string;
  status: SaleStatus;
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
}

// Données fictives pour tester l'interface.
const demoSales: Sale[] = [
  {
    id: 1,
    reference: "VTE-20261201-001",
    client: "El-Fabiente",
    phone: "690000001",
    date: "2026-12-01",
    amount: 13500,
    received: 13500,
    remaining: 0,
    paymentMethod: "Espèces",
    status: "paid",
    items: [
      { name: "Riz 5 kg", quantity: 1, price: 9500 },
      { name: "Sucre 1 kg", quantity: 2, price: 1000 },
      { name: "Huile végétale 1 L", quantity: 2, price: 1000 },
    ],
  },
  {
    id: 2,
    reference: "VTE-20261201-002",
    client: "Alvine Sequenceur",
    phone: "690000002",
    date: "2026-12-01",
    amount: 5000,
    received: 5000,
    remaining: 0,
    paymentMethod: "Mobile Money",
    status: "paid",
    items: [{ name: "Riz 5 kg", quantity: 1, price: 5000 }],
  },
  {
    id: 3,
    reference: "VTE-20261202-001",
    client: "Aristide",
    phone: "690000003",
    date: "2026-12-02",
    amount: 12000,
    received: 5000,
    remaining: 7000,
    paymentMethod: "Crédit",
    status: "credit",
    items: [
      { name: "Riz 5 kg", quantity: 1, price: 9500 },
      { name: "Sucre 1 kg", quantity: 1, price: 1000 },
      { name: "Savon de ménage", quantity: 5, price: 300 },
    ],
  },
  {
    id: 4,
    reference: "VTE-20261202-002",
    client: "Yomie Elise",
    phone: "",
    date: "2026-12-02",
    amount: 2000,
    received: 2000,
    remaining: 0,
    paymentMethod: "Espèces",
    status: "paid",
    items: [
      { name: "Jus de fruits", quantity: 4, price: 250 },
      { name: "Eau minérale", quantity: 4, price: 250 },
    ],
  },
];

// Composant principal.
export default function SalesHistory() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  // Formater les montants en FCFA.
  const formatPrice = (price: number) =>
    `${price.toLocaleString("fr-FR")} FCFA`;

  // Formater les dates.
  const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("fr-FR");

  // Filtrer les ventes.
  const filteredSales = useMemo(() => {
    return demoSales.filter((sale) => {
      const matchesSearch =
        sale.reference.toLowerCase().includes(search.toLowerCase()) ||
        sale.client.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || sale.status === statusFilter;

      const matchesDate = dateFilter === "" || sale.date === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [search, statusFilter, dateFilter]);

  // Calculer les statistiques sur les résultats filtrés.
  const totalSales = filteredSales.length;

  const totalAmount = filteredSales.reduce((sum, sale) => sum + sale.amount, 0);

  const totalCredit = filteredSales.reduce(
    (sum, sale) => sum + sale.remaining,
    0,
  );

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Historique des ventes
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Consultez et recherchez les transactions de votre boutique.
        </p>
      </div>

      {/* Avertissement démonstration */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-sm text-amber-800">
          Mode démonstration : les transactions affichées sont fictives et ne
          proviennent pas encore de la base de données.
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Nombre de ventes</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{totalSales}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Montant des ventes</p>
          <p className="mt-2 text-xl font-bold text-blue-700">
            {formatPrice(totalAmount)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Crédit restant</p>
          <p className="mt-2 text-xl font-bold text-amber-700">
            {formatPrice(totalCredit)}
          </p>
        </div>
      </div>

      {/* Recherche et filtres */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-slate-900">
          Rechercher une transaction
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Référence ou nom du client..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="paid">Payées</option>
            <option value="credit">À crédit</option>
          </select>

          <div className="relative">
            <CalendarDays
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="date"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSearch("");
            setStatusFilter("all");
            setDateFilter("");
          }}
          className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Réinitialiser les filtres
        </button>
      </section>

      {/* Tableau des ventes */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h3 className="font-semibold text-slate-900">Transactions</h3>
            <p className="mt-1 text-xs text-slate-500">
              {filteredSales.length} résultat(s)
            </p>
          </div>

          <History size={21} className="text-blue-600" />
        </div>

        {filteredSales.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
            <History size={36} className="text-slate-300" />

            <p className="mt-3 text-sm font-medium text-slate-700">
              Aucune vente trouvée
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Modifiez vos critères de recherche.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Référence</th>
                  <th className="px-5 py-4 font-medium">Client</th>
                  <th className="px-5 py-4 font-medium">Date</th>
                  <th className="px-5 py-4 font-medium">Montant</th>
                  <th className="px-5 py-4 font-medium">Statut</th>
                  <th className="px-5 py-4 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {sale.reference}
                    </td>

                    <td className="px-5 py-4 text-slate-600">{sale.client}</td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatDate(sale.date)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {formatPrice(sale.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          sale.status === "paid"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {sale.status === "paid" ? "Payée" : "À crédit"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedSale(sale)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} />
                        Détails
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Fenêtre de détails */}
      {selectedSale && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Détails de la vente
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedSale.reference}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSale(null)}
                aria-label="Fermer"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 space-y-3 rounded-lg bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm">
                <UserRound size={17} className="text-slate-400" />
                <span className="text-slate-500">Client :</span>
                <span className="font-medium text-slate-800">
                  {selectedSale.client}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <CalendarDays size={17} className="text-slate-400" />
                <span className="text-slate-500">Date :</span>
                <span className="font-medium text-slate-800">
                  {formatDate(selectedSale.date)}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Banknote size={17} className="text-slate-400" />
                <span className="text-slate-500">Paiement :</span>
                <span className="font-medium text-slate-800">
                  {selectedSale.paymentMethod}
                </span>
              </div>
            </div>

            <h4 className="mt-6 font-semibold text-slate-900">
              Articles vendus
            </h4>

            <div className="mt-3 divide-y divide-slate-100">
              {selectedSale.items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between gap-3 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-800">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.quantity} × {formatPrice(item.price)}
                    </p>
                  </div>

                  <span className="font-medium text-slate-800">
                    {formatPrice(item.quantity * item.price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total</span>
                <span className="font-bold text-slate-900">
                  {formatPrice(selectedSale.amount)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Montant reçu</span>
                <span>{formatPrice(selectedSale.received)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Reste à payer</span>
                <span className="font-semibold text-amber-700">
                  {formatPrice(selectedSale.remaining)}
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="mb-4 font-semibold text-slate-900">
                Reçu imprimable
              </h4>

              <SaleReceipt
                reference={selectedSale.reference}
                date={selectedSale.date}
                client={selectedSale.client}
                phone={selectedSale.phone}
                paymentMethod={selectedSale.paymentMethod}
                items={selectedSale.items}
                subtotal={selectedSale.items.reduce(
                  (sum, item) => sum + item.quantity * item.price,
                  0,
                )}
                discount={0}
                total={selectedSale.amount}
                received={selectedSale.received}
                remaining={selectedSale.remaining}
              />
            </div>

            <button
              type="button"
              onClick={() => setSelectedSale(null)}
              className="mt-6 w-full rounded-lg bg-slate-800 px-4 py-3 text-sm font-medium text-white hover:bg-slate-900"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
