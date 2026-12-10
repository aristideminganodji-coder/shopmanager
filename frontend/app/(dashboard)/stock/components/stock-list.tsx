"use client";

import { useMemo, useState } from "react";
import { Search, Package, Filter } from "lucide-react";

type StockStatus = "Disponible" | "Stock faible" | "Rupture";

interface StockProduct {
  id: number;
  name: string;
  category: string;
  quantity: number;
  threshold: number;
  status: StockStatus;
}

const demoProducts: StockProduct[] = [
  {
    id: 1,
    name: "Riz 5 kg",
    category: "Alimentation",
    quantity: 15,
    threshold: 5,
    status: "Disponible",
  },
  {
    id: 2,
    name: "Sucre 1 kg",
    category: "Alimentation",
    quantity: 3,
    threshold: 10,
    status: "Stock faible",
  },
  {
    id: 3,
    name: "Huile végétale 1 L",
    category: "Alimentation",
    quantity: 2,
    threshold: 8,
    status: "Stock faible",
  },
  {
    id: 4,
    name: "Eau minérale",
    category: "Boissons",
    quantity: 0,
    threshold: 10,
    status: "Rupture",
  },
  {
    id: 5,
    name: "Jus de fruits",
    category: "Boissons",
    quantity: 12,
    threshold: 5,
    status: "Disponible",
  },
  {
    id: 6,
    name: "Savon de ménage",
    category: "Entretien",
    quantity: 4,
    threshold: 8,
    status: "Stock faible",
  },
];

const statusStyles: Record<StockStatus, string> = {
  Disponible: "bg-green-50 text-green-700",
  "Stock faible": "bg-orange-50 text-orange-700",
  Rupture: "bg-red-50 text-red-700",
};

export default function StockList() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [selectedStatus, setSelectedStatus] = useState("Tous");

  const categories = [
    "Toutes",
    ...Array.from(new Set(demoProducts.map((product) => product.category))),
  ];

  const filteredProducts = useMemo(() => {
    return demoProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "Toutes" || product.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "Tous" || product.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, selectedCategory, selectedStatus]);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* En-tête */}
      <div className="border-b border-slate-100 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-slate-900">Liste des produits</h2>
            <p className="mt-1 text-xs text-slate-500">
              Consultez les quantités disponibles dans votre boutique.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            {filteredProducts.length} produit(s)
          </span>
        </div>

        {/* Recherche et filtres */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un produit..."
              aria-label="Rechercher un produit"
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="relative">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              aria-label="Filtrer par catégorie"
              className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "Toutes" ? "Toutes les catégories" : category}
                </option>
              ))}
            </select>
          </div>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            aria-label="Filtrer par statut"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="Tous">Tous les statuts</option>
            <option value="Disponible">Disponible</option>
            <option value="Stock faible">Stock faible</option>
            <option value="Rupture">Rupture</option>
          </select>
        </div>
      </div>

      {/* Tableau des produits */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4 font-medium">Produit</th>
              <th className="px-5 py-4 font-medium">Catégorie</th>
              <th className="px-5 py-4 font-medium">Quantité disponible</th>
              <th className="px-5 py-4 font-medium">Seuil d&apos;alerte</th>
              <th className="px-5 py-4 font-medium">Statut</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="transition hover:bg-slate-50">
                <td className="whitespace-nowrap px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                      <Package size={18} />
                    </div>
                    <span className="font-medium text-slate-800">
                      {product.name}
                    </span>
                  </div>
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  {product.category}
                </td>

                <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">
                  {product.quantity} unité(s)
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  {product.threshold} unité(s)
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[product.status]}`}
                  >
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <Package size={28} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-sm font-medium text-slate-600">
                    Aucun produit trouvé
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Modifiez votre recherche ou vos filtres.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
        Données fictives utilisées pour la démonstration.
      </div>
    </section>
  );
}
