import {
  Building2,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

const recentSuppliers = [
  {
    id: 1,
    name: "ETS Mahamat Distribution",
    contact: "Mahamat Ali",
    phone: "+235 66 12 34 56",
    email: "contact@mahamat-demo.com",
    address: "Marché central",
    status: "Actif",
  },
  {
    id: 2,
    name: "Société Générale Alimentaire",
    contact: "Amina Hassan",
    phone: "+235 65 23 45 67",
    email: "sga@example.com",
    address: "Quartier Moursal",
    status: "Actif",
  },
  {
    id: 3,
    name: "Distribution du Sahel",
    contact: "Abakar Moussa",
    phone: "+235 66 34 56 78",
    email: "sahel@example.com",
    address: "Avenue Charles de Gaulle",
    status: "Actif",
  },
  {
    id: 4,
    name: "ETS Nour Commerce",
    contact: "Fatimé Saleh",
    phone: "+235 67 45 67 89",
    email: "nour@example.com",
    address: "Quartier Dembé",
    status: "Inactif",
  },
];

const suppliersToFollow = [
  {
    id: 1,
    supplier: "ETS Mahamat Distribution",
    subject: "Livraison en attente",
    date: "10/12/2026",
    priority: "Élevée",
  },
  {
    id: 2,
    supplier: "Société Générale Alimentaire",
    subject: "Vérification de commande",
    date: "12/12/2026",
    priority: "Normale",
  },
  {
    id: 3,
    supplier: "Distribution du Sahel",
    subject: "Renouvellement de commande",
    date: "15/12/2026",
    priority: "Normale",
  },
];

export default function SuppliersOverview() {
  return (
    <div className="space-y-6">
      {/* Derniers fournisseurs */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">
              Derniers fournisseurs
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Aperçu des fournisseurs récemment enregistrés
            </p>
          </div>

          <Building2 className="text-slate-400" size={22} />
        </div>

        <div className="divide-y divide-slate-100">
          {recentSuppliers.map((supplier) => (
            <div
              key={supplier.id}
              className="flex flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Building2 size={20} />
                </div>

                <div>
                  <h3 className="font-medium text-slate-900">
                    {supplier.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Contact : {supplier.contact}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Phone size={13} />
                      {supplier.phone}
                    </span>

                    <span className="flex items-center gap-1">
                      <Mail size={13} />
                      {supplier.email}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {supplier.address}
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                  supplier.status === "Actif"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {supplier.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Fournisseurs à suivre */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">
              Suivi des fournisseurs
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Quelques actions de suivi à effectuer
            </p>
          </div>

          <AlertCircle className="text-amber-500" size={22} />
        </div>

        <div className="divide-y divide-slate-100">
          {suppliersToFollow.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-medium text-slate-900">{item.supplier}</h3>

                <p className="mt-1 text-sm text-slate-500">{item.subject}</p>

                <p className="mt-1 text-xs text-slate-400">
                  Date prévue : {item.date}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    item.priority === "Élevée"
                      ? "bg-red-50 text-red-700"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  Priorité {item.priority.toLowerCase()}
                </span>

                <ArrowRight size={18} className="text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Toutes les informations présentées dans cette vue sont des données
        fictives de démonstration.
      </p>
    </div>
  );
}
