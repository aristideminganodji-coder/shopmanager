"use client";

import { useState } from "react";
import {
  ArrowLeft,
  PackagePlus,
  Building2,
  CalendarDays,
  FileText,
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingBasket,
} from "lucide-react";
import {
  useSuppliers,
  type PurchasePaymentMethod,
} from "@/contexts/suppliers-context";

interface NewPurchaseProps {
  onCancel: () => void;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image?: string;
}

interface PurchaseItem {
  product: Product;
  quantity: number;
  purchasePrice: number;
}

// Produits fictifs repris de la page Ventes.
const demoProducts: Product[] = [
  {
    id: 1,
    name: "Riz 5 kg",
    description: "Sac de riz",
    price: 9500,
    stock: 15,
    category_id: 1,
    image: "/images/products/riz.jpeg",
  },
  {
    id: 2,
    name: "Sucre 1 kg",
    description: "Sucre blanc",
    price: 1000,
    stock: 20,
    category_id: 1,
    image: "/images/products/sucre.jpeg",
  },
  {
    id: 3,
    name: "Huile végétale 1 L",
    description: "Bouteille d'huile",
    price: 1000,
    stock: 8,
    category_id: 1,
    image: "/images/products/huile.jpeg",
  },
  {
    id: 4,
    name: "Eau minérale",
    description: "Bouteille d'eau",
    price: 250,
    stock: 0,
    category_id: 2,
    image: "/images/products/eau.jpeg",
  },
  {
    id: 5,
    name: "Jus de fruits",
    description: "Bouteille de jus",
    price: 250,
    stock: 12,
    category_id: 2,
    image: "/images/products/jus.jpeg",
  },
  {
    id: 6,
    name: "Savon de ménage",
    description: "Savon solide",
    price: 300,
    stock: 4,
    category_id: 3,
    image: "/images/products/savon.jpeg",
  },
];

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatFCFA(amount: number) {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}

export default function NewPurchase({ onCancel }: NewPurchaseProps) {
  const { suppliers, addPurchase } = useSuppliers();

  const [supplierId, setSupplierId] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PurchasePaymentMethod>("Espèces");
  const [amountPaid, setAmountPaid] = useState("0");
  const [purchaseDate, setPurchaseDate] = useState(getTodayDate());
  const [invoiceReference, setInvoiceReference] = useState("");

  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<PurchaseItem[]>([]);

  const [errors, setErrors] = useState<string[]>([]);
  const [validated, setValidated] = useState(false);

  const selectedSupplier = suppliers.find(
    (supplier) => String(supplier.id) === supplierId,
  );

  // Recherche des produits.
  const filteredProducts = demoProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  // Calcul du total de l'approvisionnement.
  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.purchasePrice,
    0,
  );

  const paidAmount = Number(amountPaid) || 0;

  const remainingAmount = Math.max(0, total - paidAmount);

  const paymentStatus =
    paidAmount >= total && total > 0
      ? "Payé"
      : paidAmount > 0
        ? "Partiel"
        : "En attente";
  // Ajouter un produit à l'approvisionnement.
  function addProduct(product: Product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentCart,
        {
          product,
          quantity: 1,
          purchasePrice: product.price,
        },
      ];
    });

    setValidated(false);
  }

  // Modifier la quantité.
  function updateQuantity(productId: number, change: number) {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.product.id !== productId) return item;

        return {
          ...item,
          quantity: Math.max(1, item.quantity + change),
        };
      }),
    );

    setValidated(false);
  }

  // Modifier le prix d'achat unitaire.
  function updatePurchasePrice(productId: number, value: string) {
    const price = Math.max(0, Number(value) || 0);

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId
          ? { ...item, purchasePrice: price }
          : item,
      ),
    );

    setValidated(false);
  }

  // Supprimer un produit.
  function removeProduct(productId: number) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId),
    );

    setValidated(false);
  }

  // Valider les informations générales et les produits.

  function handleValidate() {
    const newErrors: string[] = [];

    // Vérifier le fournisseur
    if (!selectedSupplier || selectedSupplier.status !== "Actif") {
      newErrors.push("Veuillez sélectionner un fournisseur actif.");
    }

    // Vérifier la date
    if (!purchaseDate) {
      newErrors.push("Veuillez renseigner la date de l'achat.");
    }

    if (purchaseDate > getTodayDate()) {
      newErrors.push("La date de l'achat ne peut pas être dans le futur.");
    }

    // Vérifier les produits
    if (cart.length === 0) {
      newErrors.push("Veuillez ajouter au moins un produit.");
    }

    if (cart.some((item) => item.purchasePrice <= 0)) {
      newErrors.push("Tous les prix d'achat doivent être supérieurs à zéro.");
    }

    // Vérifier le montant payé
    if (paidAmount < 0) {
      newErrors.push("Le montant payé ne peut pas être négatif.");
    }

    if (paidAmount > total) {
      newErrors.push("Le montant payé ne peut pas dépasser le montant total.");
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      setValidated(false);
      return;
    }

    // Enregistrer l'achat
    if (!selectedSupplier) return;

    addPurchase({
      supplierId: selectedSupplier.id,
      supplierName: selectedSupplier.name,
      purchaseDate,
      invoiceReference: invoiceReference.trim(),

      items: cart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        purchasePrice: item.purchasePrice,
        subtotal: item.quantity * item.purchasePrice,
      })),

      total,
      amountPaid: paidAmount,
      remainingAmount,
      paymentMethod,
      paymentStatus,
    });

    setErrors([]);
    setValidated(true);
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Nouvel approvisionnement
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Enregistrez un nouvel achat auprès d&apos;un fournisseur.
        </p>
      </div>

      {/* INFORMATIONS GÉNÉRALES */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
            <PackagePlus size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Informations de l&apos;achat
            </h3>
            <p className="text-xs text-slate-500">
              Fournisseur, date et référence de facture
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="supplier"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <Building2 size={16} />
              Fournisseur *
            </label>

            <select
              id="supplier"
              value={supplierId}
              onChange={(event) => {
                setSupplierId(event.target.value);
                setValidated(false);
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Sélectionner un fournisseur</option>

              {suppliers
                .filter((supplier) => supplier.status === "Actif")
                .map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name}
                  </option>
                ))}
            </select>
            {!suppliers.some((supplier) => supplier.status === "Actif") && (
              <p className="mt-2 text-xs text-amber-600">
                Aucun fournisseur actif disponible. Ajoutez ou activez un
                fournisseur.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="purchaseDate"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <CalendarDays size={16} />
              Date de l&apos;achat *
            </label>

            <input
              id="purchaseDate"
              type="date"
              value={purchaseDate}
              max={getTodayDate()}
              onChange={(event) => {
                setPurchaseDate(event.target.value);
                setValidated(false);
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="invoiceReference"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <FileText size={16} />
              Référence de la facture fournisseur
              <span className="text-xs font-normal text-slate-400">
                (Facultatif)
              </span>
            </label>

            <input
              id="invoiceReference"
              type="text"
              value={invoiceReference}
              onChange={(event) => {
                setInvoiceReference(event.target.value);
                setValidated(false);
              }}
              placeholder="Ex. FACT-2026-001"
              maxLength={100}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      </div>

      {/* SÉLECTION DES PRODUITS */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="rounded-lg bg-indigo-100 p-3 text-indigo-600">
            <ShoppingBasket size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">Produits achetés</h3>
            <p className="text-xs text-slate-500">
              Recherchez et ajoutez les produits à cet approvisionnement.
            </p>
          </div>
        </div>

        {/* Barre de recherche */}
        <div className="relative mb-5">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher un produit..."
            className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Liste des produits disponibles */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const alreadyAdded = cart.some(
              (item) => item.product.id === product.id,
            );

            return (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {product.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Prix de vente : {formatFCFA(product.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => addProduct(product)}
                  className="shrink-0 rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                  title="Ajouter ce produit"
                >
                  <Plus size={19} />
                </button>
              </div>
            );
          })}

          {filteredProducts.length === 0 && (
            <p className="col-span-full py-6 text-center text-sm text-slate-500">
              Aucun produit trouvé.
            </p>
          )}
        </div>

        {/* Panier d'approvisionnement */}
        <div className="mt-7 border-t border-slate-100 pt-5">
          <h4 className="mb-4 font-semibold text-slate-800">
            Liste des produits sélectionnés ({cart.length})
          </h4>

          {cart.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <PackagePlus size={30} className="mx-auto text-slate-400" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                Aucun produit ajouté
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Utilisez la recherche ci-dessus pour ajouter des produits.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-800">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.product.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProduct(item.product.id)}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      title="Supprimer le produit"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {/* Quantité */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-600">
                        Quantité achetée
                      </label>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    {/* Prix d'achat */}
                    <div>
                      <label
                        htmlFor={`purchase-price-${item.product.id}`}
                        className="mb-2 block text-xs font-medium text-slate-600"
                      >
                        Prix d&apos;achat unitaire (FCFA)
                      </label>

                      <input
                        id={`purchase-price-${item.product.id}`}
                        type="number"
                        min="0"
                        step="1"
                        value={item.purchasePrice}
                        onChange={(event) =>
                          updatePurchasePrice(
                            item.product.id,
                            event.target.value,
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* Sous-total */}
                    <div>
                      <p className="mb-2 text-xs font-medium text-slate-600">
                        Sous-total
                      </p>

                      <p className="py-2 text-sm font-bold text-slate-900">
                        {formatFCFA(item.quantity * item.purchasePrice)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Total général */}
        <div className="mt-6 flex flex-col gap-2 rounded-lg bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-semibold text-slate-700">
            Montant total des achats
          </span>

          <span className="text-xl font-bold text-blue-700">
            {formatFCFA(total)}
          </span>
        </div>
        {/* INFORMATIONS DE PAIEMENT */}
        <div className="mt-6 rounded-lg border border-slate-200 p-5">
          <h4 className="mb-4 font-semibold text-slate-800">
            Informations de paiement
          </h4>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="paymentMethod"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Mode de paiement
              </label>

              <select
                id="paymentMethod"
                value={paymentMethod}
                onChange={(event) =>
                  setPaymentMethod(event.target.value as PurchasePaymentMethod)
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="Espèces">Espèces</option>
                <option value="Mobile Money">Mobile Money</option>
                <option value="Crédit">Crédit</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="amountPaid"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Montant déjà payé (FCFA)
              </label>

              <input
                id="amountPaid"
                type="number"
                min="0"
                max={total}
                step="1"
                value={amountPaid}
                onChange={(event) => {
                  setAmountPaid(event.target.value);
                  setValidated(false);
                }}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Montant restant</p>
              <p className="mt-1 font-bold text-slate-900">
                {formatFCFA(remainingAmount)}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Statut du paiement</p>
              <p className="mt-1 font-bold text-slate-900">{paymentStatus}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ERREURS */}
      {errors.length > 0 && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <ul className="list-inside list-disc space-y-1 text-sm text-red-700">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* CONFIRMATION */}
      {validated && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4">
          <p className="font-semibold text-green-800">
            Informations de l&apos;approvisionnement validées.
          </p>

          <p className="mt-2 text-sm text-green-700">
            Fournisseur : {selectedSupplier?.name}
          </p>

          <p className="text-sm text-green-700">Date : {purchaseDate}</p>

          {invoiceReference.trim() && (
            <p className="text-sm text-green-700">
              Facture : {invoiceReference.trim()}
            </p>
          )}

          <p className="text-sm text-green-700">
            Nombre de produits : {cart.length}
          </p>

          <p className="text-sm text-green-700">
            Montant total : {formatFCFA(total)}
          </p>

          <p className="mt-2 text-xs text-green-700">
            Cet achat a été enregistré dans la liste des achats.
          </p>
        </div>
      )}

      {/* ACTIONS */}
      <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Retour à l&apos;historique
        </button>

        <button
          type="button"
          onClick={handleValidate}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Vérifier l&apos;approvisionnement
        </button>
      </div>
    </div>
  );
}
