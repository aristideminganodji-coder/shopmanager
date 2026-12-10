import { AlertTriangle, CheckCircle2, XCircle, ArrowRight } from "lucide-react";

const stockProducts = [
  {
    id: 1,
    name: "Riz 5 kg",
    category: "Alimentation",
    quantity: 15,
    threshold: 5,
  },
  {
    id: 2,
    name: "Sucre 1 kg",
    category: "Alimentation",
    quantity: 3,
    threshold: 10,
  },
  {
    id: 3,
    name: "Huile végétale 1 L",
    category: "Alimentation",
    quantity: 2,
    threshold: 8,
  },
  {
    id: 4,
    name: "Eau minérale",
    category: "Boissons",
    quantity: 0,
    threshold: 10,
  },
  {
    id: 5,
    name: "Jus de fruits",
    category: "Boissons",
    quantity: 12,
    threshold: 5,
  },
  {
    id: 6,
    name: "Savon de ménage",
    category: "Entretien",
    quantity: 4,
    threshold: 8,
  },
];

export default function StockOverview() {
  const outOfStock = stockProducts.filter((product) => product.quantity === 0);

  const lowStock = stockProducts.filter(
    (product) => product.quantity > 0 && product.quantity <= product.threshold,
  );

  const availableStock = stockProducts.filter(
    (product) => product.quantity > product.threshold,
  );

  return (
    <div className="space-y-6">
      {/* Résumé des niveaux de stock */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-green-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Stock disponible</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {availableStock.length}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Produits au-dessus du seuil d&apos;alerte
          </p>
        </div>

        <div className="rounded-xl border border-orange-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
              <AlertTriangle size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Stock faible</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {lowStock.length}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Produits sous leur seuil d&apos;alerte
          </p>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-50 p-3 text-red-600">
              <XCircle size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Rupture de stock</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {outOfStock.length}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Produits actuellement indisponibles
          </p>
        </div>
      </div>

      {/* Alertes de stock */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-semibold text-slate-900">
            Alertes de réapprovisionnement
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Produits dont le stock atteint ou dépasse à la baisse le seuil
            d&apos;alerte
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Produit</th>
                <th className="px-5 py-4 font-medium">Catégorie</th>
                <th className="px-5 py-4 font-medium">Quantité</th>
                <th className="px-5 py-4 font-medium">Seuil d&apos;alerte</th>
                <th className="px-5 py-4 font-medium">Statut</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {stockProducts
                .filter((product) => product.quantity <= product.threshold)
                .map((product) => {
                  const isOutOfStock = product.quantity === 0;

                  return (
                    <tr key={product.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                        {product.name}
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
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isOutOfStock
                              ? "bg-red-50 text-red-700"
                              : "bg-orange-50 text-orange-700"
                          }`}
                        >
                          {isOutOfStock ? "Rupture" : "Stock faible"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          <ArrowRight size={15} />
          <span>Données fictives utilisées pour la démonstration.</span>
        </div>
      </section>
    </div>
  );
}
