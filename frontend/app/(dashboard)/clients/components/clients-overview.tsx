import { Users, UserPlus, CreditCard, Phone, CalendarDays } from "lucide-react";

const recentClients = [
  {
    id: 1,
    name: "Mahamat Ali",
    phone: "699 12 34 56",
    date: "08/12/2026",
    status: "Actif",
  },
  {
    id: 2,
    name: "Amina Hassan",
    phone: "677 45 67 89",
    date: "07/12/2026",
    status: "Actif",
  },
  {
    id: 3,
    name: "Abakar Moussa",
    phone: "655 23 45 67",
    date: "06/12/2026",
    status: "Inactif",
  },
  {
    id: 4,
    name: "Fatimé Saleh",
    phone: "690 34 56 78",
    date: "05/12/2026",
    status: "Actif",
  },
];

const clientsWithCredit = [
  {
    id: 1,
    name: "Mahamat Ali",
    amount: 150000,
    dueDate: "15/12/2026",
  },
  {
    id: 2,
    name: "Amina Hassan",
    amount: 85000,
    dueDate: "12/12/2026",
  },
  {
    id: 3,
    name: "Abakar Moussa",
    amount: 120000,
    dueDate: "18/12/2026",
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

export default function ClientsOverview() {
  return (
    <div className="space-y-6">
      {/* Résumé */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total des clients
            </p>
            <Users className="text-blue-600" size={20} />
          </div>

          <p className="mt-3 text-2xl font-bold text-slate-900">156</p>
          <p className="mt-1 text-xs text-slate-500">Clients enregistrés</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Nouveaux clients
            </p>
            <UserPlus className="text-emerald-600" size={20} />
          </div>

          <p className="mt-3 text-2xl font-bold text-slate-900">12</p>
          <p className="mt-1 text-xs text-slate-500">
            Nouveaux clients ce mois
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Clients à crédit
            </p>
            <CreditCard className="text-amber-600" size={20} />
          </div>

          <p className="mt-3 text-2xl font-bold text-slate-900">18</p>
          <p className="mt-1 text-xs text-slate-500">
            Clients ayant un solde restant
          </p>
        </div>
      </div>

      {/* Clients récemment enregistrés */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Clients récemment enregistrés
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Les derniers clients ajoutés au système.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            4 derniers clients
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Nom du client</th>
                <th className="px-5 py-3 font-medium">Téléphone</th>
                <th className="px-5 py-3 font-medium">
                  Date d&apos;inscription
                </th>
                <th className="px-5 py-3 font-medium">Statut</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {client.name}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    <span className="flex items-center gap-2">
                      <Phone size={15} className="text-slate-400" />
                      {client.phone}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-600">{client.date}</td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        client.status === "Actif"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {client.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Clients ayant un crédit */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">
            Suivi des crédits clients
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Aperçu des clients ayant un montant à rembourser.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {clientsWithCredit.map((client) => (
            <div
              key={client.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-slate-900">{client.name}</p>

                <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays size={14} />
                  Échéance : {client.dueDate}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-sm font-semibold text-red-600">
                  {formatCurrency(client.amount)}
                </p>
                <p className="mt-1 text-xs text-slate-500">Reste à payer</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
