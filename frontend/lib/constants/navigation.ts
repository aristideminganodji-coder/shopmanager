import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  ShoppingBag,
  Warehouse,
  Users,
  Truck,
  Wallet,
  Receipt,
  ChartNoAxesCombined,
  FileBarChart,
  Settings,
  UserCog,
} from "lucide-react";

export const navigationItems = [
  {
    title: "Vue générale",
    items: [
      { label: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Gestion commerciale",
    items: [
      {
        label: "Produits",
        href: "/produits",
        icon: Package,
      },
      {
        label: "Catégories",
        href: "/categories",
        icon: Tags,
      },
      {
        label: "Ventes",
        href: "/ventes",
        icon: ShoppingCart,
      },
      {
        label: "Achats",
        href: "/achats",
        icon: ShoppingBag,
      },
      {
        label: "Stock",
        href: "/stock",
        icon: Warehouse,
      },
    ],
  },
  {
    title: "Relations commerciales",
    items: [
      {
        label: "Clients",
        href: "/clients",
        icon: Users,
      },
      {
        label: "Fournisseurs",
        href: "/fournisseurs",
        icon: Truck,
      },
    ],
  },
  {
    title: "Finances",
    items: [
      {
        label: "Caisse",
        href: "/caisse",
        icon: Wallet,
      },
      {
        label: "Dépenses",
        href: "/depenses",
        icon: Receipt,
      },
      {
        label: "Finances",
        href: "/finances",
        icon: ChartNoAxesCombined,
      },
      {
        label: "Rapports",
        href: "/rapports",
        icon: FileBarChart,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        label: "Utilisateurs",
        href: "/utilisateurs",
        icon: UserCog,
      },
      {
        label: "Paramètres",
        href: "/parametres",
        icon: Settings,
      },
    ],
  },
];
