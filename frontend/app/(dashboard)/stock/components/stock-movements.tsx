"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Search,
  ArrowLeftRight,
} from "lucide-react";

type MovementType = "Entrée" | "Sortie" | "Ajustement";

interface StockMovement {
  id: number;
  reference: string;
  product: string;
  type: MovementType;
  quantity: number;
  date: string;
  responsible: string;
  reason: string;
}

const demoMovements: StockMovement[] = [
  {
    id: 1,
    reference: "MVT-DEMO-001",
    product: "Riz 5 kg",
    type: "Entrée",
    quantity: 20,
    date: "08/12/2026",
    responsible: "Administrateur",
    reason: "Réception de marchandises",
  },
  {
    id: 2,
    reference: "MVT-DEMO-002",
    product: "Sucre 1 kg",
    type: "Sortie",
    quantity: 5,
    date: "08/12/2026",
    responsible: "Caissier",
    reason: "Vente",
  },
  {
    id: 3,
    reference: "MVT-DEMO-003",
    product: "Huile végétale 1 L",
    type: "Entrée",
    quantity: 10,
    date: "07/12/2026",
    responsible: "Administrateur",
    reason: "Réapprovisionnement",
  },
  {
    id: 4,
    reference: "MVT-DEMO-004",
    product: "Eau minérale",
    type: "Sortie",
    quantity: 8,
    date: "07/12/2026",
    responsible: "Caissier",
    reason: "Vente",
  },
  {
    id: 5,
    reference: "MVT-DEMO-005",
    product: "Savon de ménage",
    type: "Ajustement",
    quantity: -2,
    date: "06/12/2026",
    responsible: "Administrateur",
    reason: "Correction après inventaire",
  },
  {
    id: 6,
    reference: "MVT-DEMO-006",
    product: "Jus de fruits",
    type: "Entrée",
    quantity: 15,
    date: "05/12/2026",
    responsible: "Administrateur",
    reason: "Réception de marchandises",
  },
];

const movementStyles: Record<MovementType, string> = {
  Entrée: "bg-green-50 text-green-700",
  Sortie: "bg-red-50 text-red-700",
  Ajustement: "bg-orange-50 text-orange-700",
};

function MovementIcon({ type }: { type: MovementType }) {
  if (type === "Entrée") {
    return <ArrowDownLeft size={17} />;
  }

  if (type === "Sortie") {
    return <ArrowUpRight size={17} />;
  }

  return <RefreshCw size={17} />;
}

export default function StockMovements() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("Tous");

  const filteredMovements = useMemo(() => {
    return demoMovements.filter((movement) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        movement.product.toLowerCase().includes(searchValue) ||
        movement.reference.toLowerCase().includes(searchValue) ||
        movement.responsible.toLowerCase().includes(searchValue);

      const matchesType =
        selectedType === "Tous" || movement.type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [search, selectedType]);

  const entries = demoMovements.filter(
    (movement) => movement.type === "Entrée",
  ).length;

  const exits = demoMovements.filter(
    (movement) => movement.type === "Sortie",
  ).length;

  const adjustments = demoMovements.filter(
    (movement) => movement.type === "Ajustement",
  ).length;

  return (
    <div className="space-y-6">
      {/* Résumé des mouvements */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <ArrowDownLeft size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Entrées</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {entries}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">Opérations de réception</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-50 p-3 text-red-600">
              <ArrowUpRight size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Sorties</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{exits}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">Opérations de sortie</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
              <RefreshCw size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Ajustements</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {adjustments}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Corrections d&apos;inventaire
          </p>
        </div>
      </div>

      {/* Historique */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-900">
                Historique des mouvements
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Consultez les entrées, sorties et ajustements de stock.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              {filteredMovements.length} mouvement(s)
            </span>
          </div>

          {/* Recherche et filtre */}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher un produit, une référence..."
                aria-label="Rechercher un mouvement"
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
              aria-label="Filtrer par type de mouvement"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Tous">Tous les mouvements</option>
              <option value="Entrée">Entrées</option>
              <option value="Sortie">Sorties</option>
              <option value="Ajustement">Ajustements</option>
            </select>
          </div>
        </div>

        {/* Tableau */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Référence</th>
                <th className="px-5 py-4 font-medium">Produit</th>
                <th className="px-5 py-4 font-medium">Type</th>
                <th className="px-5 py-4 font-medium">Quantité</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Responsable</th>
                <th className="px-5 py-4 font-medium">Motif</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredMovements.map((movement) => (
                <tr key={movement.id} className="transition hover:bg-slate-50">
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                    {movement.reference}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-700">
                    {movement.product}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${movementStyles[movement.type]}`}
                    >
                      <MovementIcon type={movement.type} />
                      {movement.type}
                    </span>
                  </td>

                  <td
                    className={`whitespace-nowrap px-5 py-4 font-semibold ${
                      movement.quantity > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {movement.quantity > 0 ? "+" : ""}
                    {movement.quantity}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {movement.date}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {movement.responsible}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {movement.reason}
                  </td>
                </tr>
              ))}

              {filteredMovements.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <ArrowLeftRight
                      size={28}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 text-sm font-medium text-slate-600">
                      Aucun mouvement trouvé
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Modifiez votre recherche ou votre filtre.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          Historique fictif utilisé pour la démonstration.
        </div>
      </section>
    </div>
  );
}
