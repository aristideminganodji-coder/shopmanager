"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CheckCircle2, FolderOpen, Pencil, Plus, Search, Tags, Trash2 } from "lucide-react";
import StatCard from "@/components/dashboard/stat-card";
import PageHeader from "@/components/shared/page-header";
import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import StatusBadge from "@/components/ui/status-badge";
import TextInput from "@/components/ui/text-input";

interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
  isActive: boolean;
}

interface CategoryForm {
  name: string;
  description: string;
  isActive: boolean;
}

const initialCategories: Category[] = [
  { id: "1", name: "Alimentation", description: "Produits alimentaires et denrées de base", productCount: 18, isActive: true },
  { id: "2", name: "Boissons", description: "Eaux, jus et autres boissons", productCount: 9, isActive: true },
  { id: "3", name: "Hygiène et entretien", description: "Hygiène personnelle et entretien de la maison", productCount: 12, isActive: true },
  { id: "4", name: "Électronique", description: "Accessoires et petits équipements électroniques", productCount: 6, isActive: true },
  { id: "5", name: "Accessoires", description: "Accessoires divers", productCount: 0, isActive: false },
];

const emptyForm: CategoryForm = { name: "", description: "", isActive: true };

export default function CategoriesPageContent() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous les statuts");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [formError, setFormError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fr");
    return categories.filter((category) => {
      const matchesSearch =
        !query ||
        category.name.toLocaleLowerCase("fr").includes(query) ||
        category.description.toLocaleLowerCase("fr").includes(query);
      const matchesStatus =
        statusFilter === "Tous les statuts" ||
        (statusFilter === "Actives" ? category.isActive : !category.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const activeCount = categories.filter((category) => category.isActive).length;
  const inactiveCount = categories.length - activeCount;
  const productCount = categories.reduce((sum, category) => sum + category.productCount, 0);

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setIsFormOpen(true);
  }

  function openEditModal(category: Category) {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description, isActive: category.isActive });
    setFormError("");
    setIsFormOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedName = form.name.trim();
    if (!normalizedName) {
      setFormError("Le nom de la catégorie est obligatoire.");
      return;
    }
    const duplicate = categories.some(
      (category) =>
        category.id !== editingId &&
        category.name.toLocaleLowerCase("fr") === normalizedName.toLocaleLowerCase("fr"),
    );
    if (duplicate) {
      setFormError("Une catégorie portant ce nom existe déjà.");
      return;
    }

    if (editingId) {
      setCategories((current) => current.map((category) =>
        category.id === editingId
          ? { ...category, name: normalizedName, description: form.description.trim(), isActive: form.isActive }
          : category,
      ));
    } else {
      setCategories((current) => [
        { id: `demo-${Date.now()}`, name: normalizedName, description: form.description.trim(), productCount: 0, isActive: form.isActive },
        ...current,
      ]);
    }
    setIsFormOpen(false);
  }

  function confirmDelete() {
    if (!deletingId) return;
    setCategories((current) => current.filter((category) => category.id !== deletingId));
    setDeletingId(null);
  }

  const categoryToDelete = categories.find((category) => category.id === deletingId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Catégories"
        description="Organisez les produits de votre boutique par catégorie."
        action={<Button onClick={openCreateModal}><Plus size={17} /> Ajouter une catégorie</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Total des catégories" value={String(categories.length)} description="Toutes les catégories" icon={Tags} iconColor="text-blue-600" iconBackground="bg-blue-50" />
        <StatCard title="Catégories actives" value={String(activeCount)} description="Disponibles pour les produits" icon={CheckCircle2} iconColor="text-green-600" iconBackground="bg-green-50" />
        <StatCard title="Produits classés" value={String(productCount)} description="Total indiqué dans la démonstration" icon={FolderOpen} iconColor="text-violet-600" iconBackground="bg-violet-50" />
      </div>

      {inactiveCount > 0 ? (
        <p className="text-xs text-slate-500">{inactiveCount} catégorie(s) inactive(s).</p>
      ) : null}

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="relative min-w-0 flex-1">
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher une catégorie..."
              aria-label="Rechercher une catégorie"
              className="min-h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filtrer les catégories par statut" className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
            <option>Tous les statuts</option>
            <option>Actives</option>
            <option>Inactives</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Nom de la catégorie</th>
                <th className="px-5 py-4 font-semibold">Description</th>
                <th className="px-5 py-4 font-semibold">Produits</th>
                <th className="px-5 py-4 font-semibold">Statut</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCategories.map((category) => (
                <tr key={category.id} className="transition hover:bg-slate-50/80">
                  <td className="px-5 py-4 font-semibold text-slate-800">{category.name}</td>
                  <td className="max-w-sm px-5 py-4 text-slate-600">{category.description || "—"}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{category.productCount}</td>
                  <td className="px-5 py-4">
                    <StatusBadge tone={category.isActive ? "success" : "neutral"}>{category.isActive ? "Active" : "Inactive"}</StatusBadge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" aria-label={`Modifier ${category.name}`} onClick={() => openEditModal(category)}><Pencil size={16} /></Button>
                      <Button size="sm" variant="ghost" aria-label={`Supprimer ${category.name}`} title={category.productCount > 0 ? "Impossible de supprimer une catégorie contenant des produits" : "Supprimer la catégorie"} disabled={category.productCount > 0} onClick={() => setDeletingId(category.id)} className="text-red-600 hover:bg-red-50 hover:text-red-700"><Trash2 size={16} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCategories.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-12 text-center text-sm text-slate-500">Aucune catégorie ne correspond à votre recherche.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          {filteredCategories.length} catégorie(s) affichée(s) sur {categories.length}. Une catégorie contenant des produits ne peut pas être supprimée dans cette démonstration.
        </div>
      </section>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingId ? "Modifier la catégorie" : "Ajouter une catégorie"} description="Définissez le nom et les informations de la catégorie.">
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError ? <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p> : null}
          <TextInput label="Nom de la catégorie" name="category-name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Ex. Fournitures" required />
          <div>
            <label htmlFor="category-description" className="block text-sm font-medium text-slate-700">Description</label>
            <textarea id="category-description" rows={3} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} placeholder="Description facultative de la catégorie" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          </div>
          <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 text-sm text-slate-700">
            <input type="checkbox" checked={form.isActive} onChange={(event) => setForm((current) => ({ ...current, isActive: event.target.checked }))} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
            Catégorie active
          </label>
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setIsFormOpen(false)}>Annuler</Button>
            <Button type="submit">{editingId ? "Enregistrer les modifications" : "Créer la catégorie"}</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={Boolean(deletingId)} onClose={() => setDeletingId(null)} title="Supprimer cette catégorie" description={`Confirmez la suppression de « ${categoryToDelete?.name ?? "cette catégorie"} ».`}>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => setDeletingId(null)}>Annuler</Button>
          <Button variant="danger" onClick={confirmDelete}>Confirmer la suppression</Button>
        </div>
      </Modal>
    </div>
  );
}
