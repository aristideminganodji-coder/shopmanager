"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBasket,
  UserRound,
  CreditCard,
  Plus,
  Minus,
  Trash2,
  ImageIcon,
  Banknote,
  Smartphone,
  Percent,
  ReceiptText,
  X,
} from "lucide-react";
import Image from "next/image";
import SaleReceipt from "../../../../components/sales/sale-receipt";

// Structure correspondant aux champs du modèle Product.
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image?: string;
}

// Catégories fictives pour la démonstration.
const categories = [
  { id: 1, name: "Alimentation" },
  { id: 2, name: "Boissons" },
  { id: 3, name: "Entretien" },
];

// Produits fictifs respectant la structure Product.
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

// Structure d'un article du panier.
interface CartItem {
  product: Product;
  quantity: number;
}

// Modes de paiement disponibles.
type PaymentMethod = "cash" | "mobile_money" | "credit";

// Type de remise.
type DiscountType = "fixed" | "percentage";

// Clients fictifs pour la démonstration.
const demoClients = [
  { id: 1, name: "Client de passage", phone: "" },
  { id: 2, name: "N. Fabien", phone: "690000001" },
  { id: 3, name: "Yomie Elise", phone: "690000002" },
  { id: 4, name: "Aristide", phone: "690000003" },
  { id: 5, name: "Sequenseur", phone: "690000004" },
];
export default function NewSale() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedClient, setSelectedClient] = useState("1");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  const [discountType, setDiscountType] = useState<DiscountType>("fixed");

  const [discountValue, setDiscountValue] = useState("0");
  const [amountReceived, setAmountReceived] = useState("");

  const [reviewOpen, setReviewOpen] = useState(false);
  // Informations temporaires du reçu de démonstration.
  const [saleReference, setSaleReference] = useState("");
  const [saleDate, setSaleDate] = useState("");

  // Filtrage des produits selon la recherche et la catégorie.
  const filteredProducts = useMemo(() => {
    return demoProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" ||
        product.category_id === Number(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  // Ajouter un produit au panier.
  function addToCart(product: Product) {
    if (product.stock <= 0) return;

    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id && item.quantity < product.stock
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentCart, { product, quantity: 1 }];
    });
  }

  // Modifier la quantité d'un produit.
  function updateQuantity(productId: number, change: number) {
    setCart((currentCart) =>
      currentCart
        .map((item) => {
          if (item.product.id !== productId) return item;

          const newQuantity = item.quantity + change;

          if (newQuantity > item.product.stock) return item;

          return { ...item, quantity: newQuantity };
        })
        .filter((item) => item.quantity > 0),
    );
  }

  // Supprimer un produit du panier.
  function removeFromCart(productId: number) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId),
    );
  }

  // Sous-total de tous les articles.
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  // Calcul de la remise.
  const discountInput = Math.max(0, Number(discountValue) || 0);

  const discountAmount =
    discountType === "percentage"
      ? Math.min(subtotal, (subtotal * Math.min(discountInput, 100)) / 100)
      : Math.min(subtotal, discountInput);

  // Total après remise.
  const total = Math.max(0, subtotal - discountAmount);

  // Montant reçu.
  const received = Math.max(0, Number(amountReceived) || 0);

  // Monnaie à rendre.
  const change = Math.max(0, received - total);

  // Reste à payer.
  const remaining = Math.max(0, total - received);

  const selectedClientInfo = demoClients.find(
    (client) => String(client.id) === selectedClient,
  );

  // Préparer l'ouverture du récapitulatif.
  function openSaleReview() {
    if (cart.length === 0) return;

    if (paymentMethod === "credit" && selectedClient === "1") {
      alert(
        "Veuillez sélectionner un client enregistré pour une vente à crédit.",
      );
      return;
    }

    if (paymentMethod !== "credit" && received < total) {
      alert("Le montant reçu est insuffisant.");
      return;
    }

    // Générer une date locale au format AAAA-MM-JJ.
    const now = new Date();
    const localDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    // Générer une référence temporaire.
    const temporaryReference = `VTE-DEMO-${now.getTime()}`;

    setSaleDate(localDate);
    setSaleReference(temporaryReference);
    setReviewOpen(true);
  }

  const formatPrice = (price: number) =>
    `${price.toLocaleString("fr-FR")} FCFA`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Enregistrer une vente
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Sélectionnez les produits et préparez votre transaction.
        </p>
      </div>

      {/* Catalogue et panier */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-5 flex items-center gap-2">
            <ShoppingBasket size={20} className="text-blue-600" />
            <h3 className="font-semibold text-slate-900">
              Catalogue des produits
            </h3>
          </div>

          {/* Recherche */}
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
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Filtre par catégorie */}
          <div className="mt-4">
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-64"
            >
              <option value="all">Toutes les catégories</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Liste des produits */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-lg border border-slate-200 p-4 transition hover:border-blue-300"
              >
                {/* Image du produit */}
                <div className="relative mb-4 flex h-36 items-center justify-center overflow-hidden rounded-lg bg-slate-50">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-contain p-3"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-300">
                      <ImageIcon size={35} />
                      <span className="text-xs">Image indisponible</span>
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-medium text-slate-800">
                      {product.name}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      {product.description}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      product.stock > 0
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {product.stock > 0
                      ? `${product.stock} disponibles`
                      : "Épuisé"}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">
                    {formatPrice(product.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                    className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={15} />
                    Ajouter
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-500">
              Aucun produit trouvé.
            </p>
          )}
        </section>

        {/* Panier */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBasket size={20} className="text-blue-600" />
              <h3 className="font-semibold text-slate-900">Panier</h3>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              {cart.length} article(s)
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {cart.length === 0 ? (
              <div className="flex min-h-40 flex-col items-center justify-center text-center">
                <ShoppingBasket size={30} className="text-slate-300" />
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Votre panier est vide
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Ajoutez des produits pour commencer.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="border-b border-slate-100 pb-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {item.product.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatPrice(item.product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      aria-label={`Supprimer ${item.product.name}`}
                      className="rounded-lg p-1 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, -1)}
                        aria-label="Diminuer la quantité"
                        className="rounded-md border border-slate-200 p-1 hover:bg-slate-50"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, 1)}
                        disabled={item.quantity >= item.product.stock}
                        aria-label="Augmenter la quantité"
                        className="rounded-md border border-slate-200 p-1 hover:bg-slate-50 disabled:opacity-40"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-slate-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Total provisoire</span>
              <span className="text-lg font-bold text-slate-900">
                {formatPrice(total)}
              </span>
            </div>

            <button
              type="button"
              disabled={cart.length === 0}
              className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continuer la vente
            </button>
          </div>
        </section>
      </div>

      {/* Informations du client et paiement */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Client */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <UserRound size={19} className="text-blue-600" />
            <h3 className="font-semibold text-slate-900">
              Informations du client
            </h3>
          </div>

          <label className="mt-5 block text-sm font-medium text-slate-700">
            Sélectionner un client
          </label>

          <select
            value={selectedClient}
            onChange={(event) => setSelectedClient(event.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            {demoClients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          {selectedClientInfo?.phone && (
            <p className="mt-2 text-xs text-slate-500">
              Téléphone : {selectedClientInfo.phone}
            </p>
          )}

          <p className="mt-3 text-xs text-slate-500">
            Les clients affichés sont fictifs pour la démonstration.
          </p>
        </section>

        {/* Paiement */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <CreditCard size={19} className="text-blue-600" />
            <h3 className="font-semibold text-slate-900">Mode de paiement</h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("cash")}
              className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm ${
                paymentMethod === "cash"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              <Banknote size={17} />
              Espèces
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("mobile_money")}
              className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm ${
                paymentMethod === "mobile_money"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              <Smartphone size={17} />
              Mobile Money
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("credit")}
              className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm ${
                paymentMethod === "credit"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              <CreditCard size={17} />
              Crédit
            </button>
          </div>

          {paymentMethod !== "credit" && (
            <div className="mt-5">
              <label className="block text-sm font-medium text-slate-700">
                Montant reçu (FCFA)
              </label>

              <input
                type="number"
                min="0"
                value={amountReceived}
                onChange={(event) => setAmountReceived(event.target.value)}
                placeholder="Saisir le montant reçu"
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
          )}

          {paymentMethod === "credit" && (
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              Cette vente sera préparée comme une vente à crédit. Le client doit
              être enregistré.
            </p>
          )}
        </section>
      </div>

      {/* Remise et récapitulatif */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Percent size={19} className="text-blue-600" />
          <h3 className="font-semibold text-slate-900">
            Remise et récapitulatif
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Type de remise
            </label>

            <select
              value={discountType}
              onChange={(event) =>
                setDiscountType(event.target.value as DiscountType)
              }
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="fixed">Montant fixe (FCFA)</option>
              <option value="percentage">Pourcentage (%)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Valeur de la remise
            </label>

            <input
              type="number"
              min="0"
              max={discountType === "percentage" ? 100 : subtotal}
              value={discountValue}
              onChange={(event) => setDiscountValue(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Sous-total</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Remise</span>
            <span className="font-medium text-red-600">
              - {formatPrice(discountAmount)}
            </span>
          </div>

          <div className="flex justify-between border-t border-slate-100 pt-3">
            <span className="font-semibold text-slate-800">Total à payer</span>
            <span className="text-xl font-bold text-blue-700">
              {formatPrice(total)}
            </span>
          </div>

          {paymentMethod !== "credit" && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Montant reçu</span>
                <span>{formatPrice(received)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Monnaie à rendre</span>
                <span className="font-semibold text-green-700">
                  {formatPrice(change)}
                </span>
              </div>
            </>
          )}

          {paymentMethod === "credit" && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Montant restant dû</span>
              <span className="font-semibold text-amber-700">
                {formatPrice(total)}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={openSaleReview}
          disabled={cart.length === 0}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ReceiptText size={18} />
          Vérifier la vente
        </button>
      </section>

      {/* Fenêtre de vérification */}
      {reviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                Vérification de la vente
              </h3>

              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                aria-label="Fermer"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Vérifiez les informations avant de poursuivre.
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Client</span>
                <span className="font-medium">{selectedClientInfo?.name}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Paiement</span>
                <span className="font-medium">
                  {paymentMethod === "cash"
                    ? "Espèces"
                    : paymentMethod === "mobile_money"
                      ? "Mobile Money"
                      : "Crédit"}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-3">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex justify-between gap-3 py-2 text-sm"
                  >
                    <span className="text-slate-600">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between border-t border-slate-100 pt-3 font-bold">
                <span>Total</span>
                <span className="text-blue-700">{formatPrice(total)}</span>
              </div>
            </div>

            <p className="mt-5 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
              Mode démonstration : aucune vente n&apos;est encore enregistrée
              dans la base de données.
            </p>
            {/* Reçu imprimable */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="mb-4 font-semibold text-slate-900">
                Reçu de la vente
              </h4>

              <SaleReceipt
                reference={saleReference}
                date={saleDate}
                client={selectedClientInfo?.name ?? "Client de passage"}
                phone={selectedClientInfo?.phone}
                paymentMethod={
                  paymentMethod === "cash"
                    ? "Espèces"
                    : paymentMethod === "mobile_money"
                      ? "Mobile Money"
                      : "Crédit"
                }
                items={cart.map((item) => ({
                  name: item.product.name,
                  quantity: item.quantity,
                  price: item.product.price,
                }))}
                subtotal={subtotal}
                discount={discountAmount}
                total={total}
                received={paymentMethod === "credit" ? 0 : received}
                remaining={paymentMethod === "credit" ? total : remaining}
              />
            </div>
            <button
              type="button"
              onClick={() => setReviewOpen(false)}
              className="mt-5 w-full rounded-lg bg-slate-800 px-4 py-3 text-sm font-medium text-white hover:bg-slate-900"
            >
              Retour à la vente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
