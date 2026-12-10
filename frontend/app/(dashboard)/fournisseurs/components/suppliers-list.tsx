"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Eye, Pencil, Trash2, Building2, X } from "lucide-react";

import {
  useSuppliers,
  type Supplier,
  type SupplierForm,
} from "@/contexts/suppliers-context";

const emptyForm: SupplierForm = {
  name: "",
  contactName: "",
  phone: "",
  email: "",
  address: "",
  status: "Actif",
};

export default function SuppliersList() {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier } =
    useSuppliers();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [form, setForm] = useState<SupplierForm>(emptyForm);
  const [formError, setFormError] = useState("");

  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
    null,
  );

  const [supplierToDelete, setSupplierToDelete] = useState<Supplier | null>(
    null,
  );

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSupplierId, setEditingSupplierId] = useState<number | null>(
    null,
  );

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        supplier.name.toLowerCase().includes(searchValue) ||
        supplier.phone.toLowerCase().includes(searchValue) ||
        supplier.contactName.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "Tous" || supplier.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [suppliers, search, statusFilter]);

  function handleFormChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    setFormError("");
  }

  function handleAddSupplier(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedPhone = form.phone.trim().replace(/\s+/g, "");

    const phoneAlreadyExists = suppliers.some(
      (supplier) => supplier.phone.replace(/\s+/g, "") === normalizedPhone,
    );

    if (phoneAlreadyExists) {
      setFormError("Ce numéro de téléphone est déjà utilisé.");
      return;
    }

    addSupplier({
      name: form.name.trim(),
      contactName: form.contactName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      status: form.status,
    });

    setForm(emptyForm);
    setFormError("");
    setIsAddModalOpen(false);
    setSearch("");
    setStatusFilter("Tous");
  }

  function handleUpdateSupplier(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingSupplierId === null) {
      setFormError("Aucun fournisseur sélectionné pour la modification.");
      return;
    }

    const normalizedPhone = form.phone.trim().replace(/\s+/g, "");

    const phoneAlreadyExists = suppliers.some(
      (supplier) =>
        supplier.id !== editingSupplierId &&
        supplier.phone.replace(/\s+/g, "") === normalizedPhone,
    );

    if (phoneAlreadyExists) {
      setFormError(
        "Ce numéro de téléphone est déjà utilisé par un autre fournisseur.",
      );
      return;
    }

    updateSupplier(editingSupplierId, {
      name: form.name.trim(),
      contactName: form.contactName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      status: form.status,
    });

    setForm(emptyForm);
    setFormError("");
    setEditingSupplierId(null);
    setIsEditModalOpen(false);
  }

  function handleDeleteSupplier() {
    if (!supplierToDelete) return;

    deleteSupplier(supplierToDelete.id);

    setSupplierToDelete(null);
  }

  return (
    <div className="space-y-5">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Liste des fournisseurs
          </h2>
          <p className="text-sm text-slate-500">
            Consultez et gérez les fournisseurs enregistrés.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setFormError("");
            setEditingSupplierId(null);
            setIsEditModalOpen(false);
            setIsAddModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <Plus size={18} />
          Ajouter un fournisseur
        </button>
      </div>

      {/* Recherche et filtre */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher par nom, contact ou téléphone..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="Tous">Tous les statuts</option>
          <option value="Actif">Actifs</option>
          <option value="Inactif">Inactifs</option>
        </select>
      </div>

      {/* Tableau */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h3 className="font-semibold text-slate-900">Fournisseurs</h3>
            <p className="mt-1 text-xs text-slate-500">
              {filteredSuppliers.length} résultat(s)
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Fournisseur</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Téléphone</th>
                <th className="px-5 py-3 font-medium">Statut</th>
                <th className="px-5 py-3 font-medium">Date d&apos;ajout</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredSuppliers.map((supplier) => (
                <tr key={supplier.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Building2 size={19} />
                      </div>

                      <div>
                        <p className="font-medium text-slate-900">
                          {supplier.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {supplier.address || "Adresse non renseignée"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {supplier.contactName || "Non renseigné"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">{supplier.phone}</td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        supplier.status === "Actif"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {supplier.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {supplier.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setSelectedSupplier(supplier)}
                        title="Consulter"
                        aria-label={`Consulter ${supplier.name}`}
                        className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingSupplierId(supplier.id);
                          setForm({
                            name: supplier.name,
                            contactName: supplier.contactName,
                            phone: supplier.phone,
                            email: supplier.email,
                            address: supplier.address,
                            status: supplier.status,
                          });
                          setFormError("");
                          setIsEditModalOpen(true);
                        }}
                        title="Modifier"
                        aria-label={`Modifier ${supplier.name}`}
                        className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSupplierToDelete(supplier)}
                        title="Supprimer"
                        aria-label={`Supprimer ${supplier.name}`}
                        className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSuppliers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    Aucun fournisseur ne correspond à votre recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fenêtre d'ajout et de modification */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {isEditModalOpen
                    ? "Modifier le fournisseur"
                    : "Ajouter un fournisseur"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {isEditModalOpen
                    ? "Modifiez les informations de ce fournisseur."
                    : "Renseignez les informations du nouveau fournisseur."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsAddModalOpen(false);
                  setIsEditModalOpen(false);
                  setEditingSupplierId(null);
                  setForm(emptyForm);
                  setFormError("");
                }}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Fermer la fenêtre"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={
                isEditModalOpen ? handleUpdateSupplier : handleAddSupplier
              }
              className="space-y-5 p-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="supplier-name"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Nom de l&apos;entreprise *
                  </label>
                  <input
                    id="supplier-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder="Ex. : ETS Exemple Distribution"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="supplier-contact"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Nom du contact
                  </label>
                  <input
                    id="supplier-contact"
                    name="contactName"
                    type="text"
                    value={form.contactName}
                    onChange={handleFormChange}
                    placeholder="Nom du responsable"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="supplier-phone"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Téléphone *
                  </label>
                  <input
                    id="supplier-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleFormChange}
                    placeholder="+235 XX XX XX XX"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="supplier-email"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Adresse e-mail
                  </label>
                  <input
                    id="supplier-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleFormChange}
                    placeholder="exemple@email.com"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="supplier-status"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Statut *
                  </label>
                  <select
                    id="supplier-status"
                    name="status"
                    value={form.status}
                    onChange={handleFormChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Actif">Actif</option>
                    <option value="Inactif">Inactif</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="supplier-address"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Adresse
                  </label>
                  <textarea
                    id="supplier-address"
                    name="address"
                    rows={3}
                    value={form.address}
                    onChange={handleFormChange}
                    placeholder="Adresse du fournisseur"
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {formError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setIsEditModalOpen(false);
                    setEditingSupplierId(null);
                    setForm(emptyForm);
                    setFormError("");
                  }}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {isEditModalOpen
                    ? "Enregistrer les modifications"
                    : "Enregistrer le fournisseur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fenêtre de consultation */}
      {selectedSupplier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
            {/* En-tête */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Détails du fournisseur
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Informations générales du fournisseur.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSupplier(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Informations */}
            <div className="space-y-5 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Building2 size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {selectedSupplier.name}
                  </h3>

                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      selectedSupplier.status === "Actif"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {selectedSupplier.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Nom du contact
                  </p>
                  <p className="mt-1 text-sm text-slate-800">
                    {selectedSupplier.contactName || "Non renseigné"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Téléphone
                  </p>
                  <p className="mt-1 text-sm text-slate-800">
                    {selectedSupplier.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Adresse e-mail
                  </p>
                  <p className="mt-1 break-all text-sm text-slate-800">
                    {selectedSupplier.email || "Non renseignée"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Adresse physique
                  </p>
                  <p className="mt-1 text-sm text-slate-800">
                    {selectedSupplier.address || "Non renseignée"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Date d&apos;enregistrement
                  </p>
                  <p className="mt-1 text-sm text-slate-800">
                    {selectedSupplier.createdAt}
                  </p>
                </div>
              </div>
            </div>

            {/* Pied de fenêtre */}
            <div className="flex justify-end border-t border-slate-100 px-6 py-4">
              <button
                type="button"
                onClick={() => setSelectedSupplier(null)}
                className="rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fenêtre de confirmation de suppression */}
      {supplierToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-supplier-title"
            aria-describedby="delete-supplier-description"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2
              id="delete-supplier-title"
              className="text-lg font-semibold text-slate-900"
            >
              Supprimer ce fournisseur ?
            </h2>

            <p
              id="delete-supplier-description"
              className="mt-2 text-sm text-slate-600"
            >
              Voulez-vous vraiment supprimer{" "}
              <span className="font-semibold text-slate-900">
                {supplierToDelete.name}
              </span>
              ? Cette action est irréversible.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSupplierToDelete(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Annuler
              </button>

              <button
                type="button"
                onClick={handleDeleteSupplier}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Confirmer la suppression
              </button>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-slate-400">
        Les données sont fictives et les nouveaux fournisseurs sont conservés
        uniquement en mémoire pendant l&apos;utilisation de cette page.
      </p>
    </div>
  );
}
