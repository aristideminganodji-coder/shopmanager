"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

import StatCard from "@/components/dashboard/stat-card";
import PageHeader from "@/components/shared/page-header";
import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import StatusBadge from "@/components/ui/status-badge";
import TextInput from "@/components/ui/text-input";

type ProductStatus = "Actif" | "Stock faible" | "Rupture";

interface Product {
  id: string;
  name: string;
  reference: string;
  category: string;
  price: number;
  stock: number;
  minimumStock: number;
}

interface ProductForm {
  name: string;
  reference: string;
  category: string;
  price: string;
  stock: string;
  minimumStock: string;
}

const productCategories = [
  "Alimentation",
  "Boissons",
  "Hygiène et entretien",
  "Électronique",
  "Accessoires",
];

const initialProducts: Product[] = [
  { id: "1", name: "Riz parfumé 25 kg", reference: "PRD-001", category: "Alimentation", price: 18000, stock: 12, minimumStock: 5 },
  { id: "2", name: "Huile végétale 1 L", reference: "PRD-002", category: "Alimentation", price: 1500, stock: 2, minimumStock: 5 },
  { id: "3", name: "Sucre 1 kg", reference: "PRD-003", category: "Alimentation", price: 900, stock: 3, minimumStock: 5 },
  { id: "4", name: "Savon de ménage", reference: "PRD-004", category: "Hygiène et entretien", price: 500, stock: 28, minimumStock: 8 },
  { id: "5", name: "Eau minérale 1,5 L", reference: "PRD-005", category: "Boissons", price: 600, stock: 0, minimumStock: 10 },
  { id: "6", name: "Chargeur USB", reference: "PRD-006", category: "Électronique", price: 3500, stock: 14, minimumStock: 3 },
];

const emptyForm: ProductForm = {
  name: "",
  reference: "",
  category: productCategories[0],
  price: "",
  stock: "",
  minimumStock: "5",
};

function getProductStatus(product: Product): ProductStatus {
  if (product.stock <= 0) return "Rupture";
  if (product.stock <= product.minimumStock) return "Stock faible";
  return "Actif";
}

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value)} FCFA`;
}

function getTone(status: ProductStatus) {
  if (status === "Rupture") return "danger" as const;
  if (status === "Stock faible") return "warning" as const;
  return "success" as const;
}

export default function ProductsPageContent() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes les catégories");
  const [statusFilter, setStatusFilter] = useState("Tous les statuts");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [formError, setFormError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fr");

    return products.filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLocaleLowerCase("fr").includes(query) ||
        product.reference.toLocaleLowerCase("fr").includes(query);
      const matchesCategory =
        categoryFilter === "Toutes les catégories" || product.category === categoryFilter;
      const status = getProductStatus(product);
      const matchesStatus = statusFilter === "Tous les statuts" || status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= product.minimumStock,
  ).length;
  const outOfStockCount = products.filter((product) => product.stock <= 0).length;
  const availableCount = products.length - outOfStockCount;

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setIsFormOpen(true);
  }

  function openEditModal(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      reference: product.reference,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      minimumStock: String(product.minimumStock),
    });
    setFormError("");
    setIsFormOpen(true);
  }

  function updateForm(field: keyof ProductForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    const minimumStock = Number(form.minimumStock);

    if (!form.name.trim() || !form.reference.trim()) {
      setFormError("Le nom et la référence sont obligatoires.");
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      setFormError("Saisissez un prix supérieur à zéro.");
      return;
    }
    if (!Number.isInteger(stock) || stock < 0 || !Number.isInteger(minimumStock) || minimumStock < 0) {
      setFormError("Le stock et le seuil doivent être des nombres entiers positifs ou nuls.");
      return;
    }

    const savedProduct: Product = {
      id: editingId ?? `demo-${Date.now()}`,
      name: form.name.trim(),
      reference: form.reference.trim().toUpperCase(),
      category: form.category,
      price,
      stock,
      minimumStock,
    };

    setProducts((current) =>
      editingId
        ? current.map((product) => (product.id === editingId ? savedProduct : product))
        : [savedProduct, ...current],
    );
    setIsFormOpen(false);
  }

  function confirmDelete() {
    if (!deletingId) return;
    setProducts((current) => current.filter((product) => product.id !== deletingId));
    setDeletingId(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Produits"
        description="Consultez et gérez les produits de votre boutique."
        action={
          <Button onClick={openCreateModal}>
            <Plus size={17} /> Ajouter un produit
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total des produits" value={String(products.length)} description="Références enregistrées" icon={Package} iconColor="text-blue-600" iconBackground="bg-blue-50" />
        <StatCard title="Disponibles" value={String(availableCount)} description="Avec un stock positif" icon={CheckCircle2} iconColor="text-green-600" iconBackground="bg-green-50" />
        <StatCard title="Stock faible" value={String(lowStockCount)} description="Sous le seuil minimum" icon={AlertTriangle} iconColor="text-orange-600" iconBackground="bg-orange-50" />
        <StatCard title="En rupture" value={String(outOfStockCount)} description="À réapprovisionner" icon={Boxes} iconColor="text-red-600" iconBackground="bg-red-50" />
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher par nom ou référence..."
              aria-label="Rechercher un produit"
              className="min-h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filtrer par catégorie" className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
              <option>Toutes les catégories</option>
              {productCategories.map((category) => <option key={category}>{category}</option>)}
            </select>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filtrer par statut" className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
              <option>Tous les statuts</option>
              <option>Actif</option>
              <option>Stock faible</option>
              <option>Rupture</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Produit</th>
                <th className="px-5 py-4 font-semibold">Catégorie</th>
                <th className="px-5 py-4 font-semibold">Prix unitaire</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Statut</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => {
                const status = getProductStatus(product);
                return (
                  <tr key={product.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{product.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{product.reference}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{product.category}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">{formatPrice(product.price)}</td>
                    <td className="px-5 py-4">
                      <span className="font-semibold text-slate-800">{product.stock}</span>
                      <span className="ml-1 text-xs text-slate-500">(seuil : {product.minimumStock})</span>
                    </td>
                    <td className="px-5 py-4"><StatusBadge tone={getTone(status)}>{status}</StatusBadge></td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" aria-label={`Modifier ${product.name}`} onClick={() => openEditModal(product)}><Pencil size={16} /></Button>
                        <Button size="sm" variant="ghost" aria-label={`Supprimer ${product.name}`} onClick={() => setDeletingId(product.id)} className="text-red-600 hover:bg-red-50 hover:text-red-700"><Trash2 size={16} /></Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-sm text-slate-500">Aucun produit ne correspond à votre recherche.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          {filteredProducts.length} produit(s) affiché(s) sur {products.length}
        </div>
      </section>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingId ? "Modifier le produit" : "Ajouter un produit"} description="Renseignez les informations principales du produit.">
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError ? <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p> : null}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextInput label="Nom du produit" name="name" value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Ex. Riz parfumé 25 kg" required />
            <TextInput label="Référence" name="reference" value={form.reference} onChange={(event) => updateForm("reference", event.target.value)} placeholder="Ex. PRD-007" required />
            <div>
              <label htmlFor="product-category" className="block text-sm font-medium text-slate-700">Catégorie</label>
              <select id="product-category" value={form.category} onChange={(event) => updateForm("category", event.target.value)} className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                {productCategories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
            <TextInput label="Prix de vente (FCFA)" name="price" type="number" min="1" step="1" value={form.price} onChange={(event) => updateForm("price", event.target.value)} placeholder="Ex. 1500" required />
            <TextInput label="Quantité en stock" name="stock" type="number" min="0" step="1" value={form.stock} onChange={(event) => updateForm("stock", event.target.value)} placeholder="Ex. 10" required />
            <TextInput label="Seuil de stock minimum" name="minimumStock" type="number" min="0" step="1" value={form.minimumStock} onChange={(event) => updateForm("minimumStock", event.target.value)} required />
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setIsFormOpen(false)}>Annuler</Button>
            <Button type="submit">{editingId ? "Enregistrer les modifications" : "Créer le produit"}</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={Boolean(deletingId)} onClose={() => setDeletingId(null)} title="Supprimer ce produit" description="Cette action retirera le produit de la liste de démonstration.">
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => setDeletingId(null)}>Annuler</Button>
          <Button variant="danger" onClick={confirmDelete}>Confirmer la suppression</Button>
        </div>
      </Modal>
    </div>
  );
}
