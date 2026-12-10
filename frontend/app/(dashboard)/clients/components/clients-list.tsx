"use client";

import { useMemo, useState } from "react";
import {
  Search,
  UserPlus,
  Pencil,
  Trash2,
  Eye,
  X,
  Users,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
} from "lucide-react";

type ClientStatus = "Actif" | "Inactif";

interface Client {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  registrationDate: string;
  status: ClientStatus;
}

const initialClients: Client[] = [
  {
    id: 1,
    fullName: "Mahamat Ali",
    phone: "699 12 34 56",
    email: "mahamat@example.com",
    address: "N'Djamena, Tchad",
    registrationDate: "2026-12-08",
    status: "Actif",
  },
  {
    id: 2,
    fullName: "Amina Hassan",
    phone: "677 45 67 89",
    email: "amina@example.com",
    address: "",
    registrationDate: "2026-12-07",
    status: "Actif",
  },
  {
    id: 3,
    fullName: "Abakar Moussa",
    phone: "655 23 45 67",
    email: "",
    address: "Moundou, Tchad",
    registrationDate: "2026-12-06",
    status: "Inactif",
  },
  {
    id: 4,
    fullName: "Fatimé Saleh",
    phone: "690 34 56 78",
    email: "fatime@example.com",
    address: "N'Djamena, Tchad",
    registrationDate: "2026-12-05",
    status: "Actif",
  },
];

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
};

export default function ClientsList() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        client.fullName.toLowerCase().includes(searchValue) ||
        client.phone.toLowerCase().includes(searchValue) ||
        client.email.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "Tous" || client.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [clients, search, statusFilter]);

  function openAddForm() {
    setEditingClient(null);
    setFormData(emptyForm);
    setFormError("");
    setIsFormOpen(true);
  }

  function openEditForm(client: Client) {
    setEditingClient(client);
    setFormData({
      fullName: client.fullName,
      phone: client.phone,
      email: client.email,
      address: client.address,
    });
    setFormError("");
    setIsFormOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fullName = formData.fullName.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim();

    if (!fullName || !phone) {
      setFormError("Le nom complet et le téléphone sont obligatoires.");
      return;
    }

    if (
      clients.some(
        (client) =>
          client.phone.replace(/\s/g, "") === phone.replace(/\s/g, "") &&
          client.id !== editingClient?.id,
      )
    ) {
      setFormError("Ce numéro de téléphone est déjà enregistré.");
      return;
    }

    if (editingClient) {
      setClients((current) =>
        current.map((client) =>
          client.id === editingClient.id
            ? { ...client, ...formData, fullName, phone, email }
            : client,
        ),
      );
    } else {
      const newClient: Client = {
        id: Math.max(0, ...clients.map((client) => client.id)) + 1,
        ...formData,
        fullName,
        phone,
        email,
        registrationDate: new Date().toISOString().slice(0, 10),
        status: "Actif",
      };

      setClients((current) => [newClient, ...current]);
    }

    setIsFormOpen(false);
    setEditingClient(null);
    setFormData(emptyForm);
    setFormError("");
  }

  function deleteClient() {
    if (!clientToDelete) return;

    setClients((current) =>
      current.filter((client) => client.id !== clientToDelete.id),
    );

    setClientToDelete(null);
  }

  function formatDate(date: string) {
    return new Intl.DateTimeFormat("fr-FR").format(
      new Date(`${date}T00:00:00`),
    );
  }

  return (
    <div className="space-y-5">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Liste des clients
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {clients.length} client(s) enregistré(s)
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <UserPlus size={18} />
          Ajouter un client
        </button>
      </div>

      {/* Recherche et filtre */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_200px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher par nom, téléphone ou e-mail..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="Tous">Tous les statuts</option>
          <option value="Actif">Actifs</option>
          <option value="Inactif">Inactifs</option>
        </select>
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Téléphone</th>
              <th className="px-4 py-3 font-semibold">E-mail</th>
              <th className="px-4 py-3 font-semibold">Inscription</th>
              <th className="px-4 py-3 font-semibold">Statut</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredClients.map((client) => (
              <tr key={client.id} className="hover:bg-slate-50">
                <td className="px-4 py-4 font-medium text-slate-900">
                  {client.fullName}
                </td>
                <td className="px-4 py-4 text-slate-600">{client.phone}</td>
                <td className="px-4 py-4 text-slate-600">
                  {client.email || "Non renseigné"}
                </td>
                <td className="px-4 py-4 text-slate-600">
                  {formatDate(client.registrationDate)}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      client.status === "Actif"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {client.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      title="Voir le client"
                      aria-label={`Voir ${client.fullName}`}
                      onClick={() => setSelectedClient(client)}
                      className="rounded-md p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye size={17} />
                    </button>
                    <button
                      type="button"
                      title="Modifier le client"
                      aria-label={`Modifier ${client.fullName}`}
                      onClick={() => openEditForm(client)}
                      className="rounded-md p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      type="button"
                      title="Supprimer le client"
                      aria-label={`Supprimer ${client.fullName}`}
                      onClick={() => setClientToDelete(client)}
                      className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredClients.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center">
                  <Users className="mx-auto mb-2 text-slate-300" size={28} />
                  <p className="font-medium text-slate-700">
                    Aucun client trouvé
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Modifiez votre recherche ou votre filtre.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-400">
        {filteredClients.length} résultat(s) sur {clients.length} client(s).
        Données fictives de démonstration.
      </p>

      {/* Formulaire d'ajout et de modification */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {editingClient ? "Modifier le client" : "Ajouter un client"}
              </h3>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Fermer"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Nom complet <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={(event) =>
                    setFormData({ ...formData, fullName: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  placeholder="Ex. : Mahamat Ali"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Téléphone <span className="text-red-500">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(event) =>
                    setFormData({ ...formData, phone: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  placeholder="Ex. : 699 12 34 56"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  placeholder="Ex. : client@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Adresse{" "}
                  <span className="text-xs font-normal text-slate-400">
                    (facultative)
                  </span>
                </label>
                <input
                  id="address"
                  value={formData.address}
                  onChange={(event) =>
                    setFormData({ ...formData, address: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  placeholder="Ville, quartier..."
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                >
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {editingClient
                    ? "Enregistrer les modifications"
                    : "Enregistrer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Détails du client */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                Fiche du client
              </h3>
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                aria-label="Fermer"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <h4 className="mb-5 text-xl font-bold text-slate-900">
              {selectedClient.fullName}
            </h4>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-slate-400" />
                <span>{selectedClient.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-slate-400" />
                <span>{selectedClient.email || "Non renseigné"}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-slate-400" />
                <span>{selectedClient.address || "Non renseignée"}</span>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays size={18} className="text-slate-400" />
                <span>
                  Inscrit le {formatDate(selectedClient.registrationDate)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                className="rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation de suppression */}
      {clientToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">
              Supprimer ce client ?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Voulez-vous vraiment supprimer{" "}
              <strong>{clientToDelete.fullName}</strong> ? Cette action est
              irréversible dans cette démonstration.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setClientToDelete(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={deleteClient}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
