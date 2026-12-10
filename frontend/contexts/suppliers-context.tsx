"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Type représentant un fournisseur
export type Supplier = {
  id: number;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
  status: "Actif" | "Inactif";
  createdAt: string;
};

// Type des informations modifiables d'un fournisseur
export type SupplierForm = Omit<Supplier, "id" | "createdAt">;
// Modes de paiement possibles pour un achat
export type PurchasePaymentMethod = "Espèces" | "Mobile Money" | "Crédit";

// Statut de paiement d'un achat
export type PurchasePaymentStatus = "Payé" | "Partiel" | "En attente";

// Informations d'un produit acheté
export type PurchaseItem = {
  productId: number;
  productName: string;
  quantity: number;
  purchasePrice: number;
  subtotal: number;
};

// Informations complètes d'un achat
export type Purchase = {
  id: number;
  reference: string;

  // Informations du fournisseur au moment de l'achat
  supplierId: number;
  supplierName: string;

  purchaseDate: string;
  invoiceReference: string;

  items: PurchaseItem[];

  total: number;
  amountPaid: number;
  remainingAmount: number;

  paymentMethod: PurchasePaymentMethod;
  paymentStatus: PurchasePaymentStatus;

  createdAt: string;
};

// Informations nécessaires pour enregistrer un achat
export type PurchaseForm = Omit<Purchase, "id" | "createdAt" | "reference">;

// Fournisseurs fictifs utilisés pour la démonstration
const initialSuppliers: Supplier[] = [
  {
    id: 1,
    name: "ETS Mahamat Distribution",
    contactName: "Mahamat Ali",
    phone: "+235 66 12 34 56",
    email: "contact@mahamat-demo.com",
    address: "Marché central",
    status: "Actif",
    createdAt: "08/12/2026",
  },
  {
    id: 2,
    name: "Société Générale Alimentaire",
    contactName: "Amina Hassan",
    phone: "+235 65 23 45 67",
    email: "sga@example.com",
    address: "Quartier Moursal",
    status: "Actif",
    createdAt: "07/12/2026",
  },
  {
    id: 3,
    name: "Distribution du Sahel",
    contactName: "Abakar Moussa",
    phone: "+235 66 34 56 78",
    email: "sahel@example.com",
    address: "Avenue Charles de Gaulle",
    status: "Actif",
    createdAt: "06/12/2026",
  },
  {
    id: 4,
    name: "ETS Nour Commerce",
    contactName: "Fatimé Saleh",
    phone: "+235 67 45 67 89",
    email: "nour@example.com",
    address: "Quartier Dembé",
    status: "Inactif",
    createdAt: "05/12/2026",
  },
  {
    id: 5,
    name: "Alimentation Moderne",
    contactName: "Moussa Brahim",
    phone: "+235 68 56 78 90",
    email: "moderne@example.com",
    address: "Quartier Chagoua",
    status: "Actif",
    createdAt: "04/12/2026",
  },
];

// Définition des données et opérations disponibles dans le contexte
type SuppliersContextType = {
  suppliers: Supplier[];
  purchases: Purchase[];

  addSupplier: (supplier: SupplierForm) => void;
  updateSupplier: (id: number, supplier: SupplierForm) => void;
  deleteSupplier: (id: number) => void;

  addPurchase: (purchase: PurchaseForm) => void;
  getSupplierPurchases: (supplierId: number) => Purchase[];
};

// Création du contexte
const SuppliersContext = createContext<SuppliersContextType | undefined>(
  undefined,
);

// Fournisseur du contexte
export function SuppliersProvider({ children }: { children: ReactNode }) {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  function addSupplier(supplier: SupplierForm) {
    const newSupplier: Supplier = {
      ...supplier,
      id: Date.now(),
      createdAt: new Date().toLocaleDateString("fr-FR"),
    };

    setSuppliers((previous) => [newSupplier, ...previous]);
  }

  function updateSupplier(id: number, updatedSupplier: SupplierForm) {
    setSuppliers((previous) =>
      previous.map((supplier) =>
        supplier.id === id ? { ...supplier, ...updatedSupplier } : supplier,
      ),
    );
  }

  function deleteSupplier(id: number) {
    setSuppliers((previous) =>
      previous.filter((supplier) => supplier.id !== id),
    );
  }

  // Enregistrer un nouvel achat
  function addPurchase(purchase: PurchaseForm) {
    const timestamp = Date.now();

    const newPurchase: Purchase = {
      ...purchase,
      id: timestamp,
      reference: `ACH-${timestamp}`,
      createdAt: new Date().toLocaleDateString("fr-FR"),
    };

    setPurchases((previous) => [newPurchase, ...previous]);
  }

  // Récupérer les achats d'un fournisseur
  function getSupplierPurchases(supplierId: number) {
    return purchases.filter((purchase) => purchase.supplierId === supplierId);
  }
  return (
    <SuppliersContext.Provider
      value={{
        suppliers,
        purchases,
        addSupplier,
        updateSupplier,
        deleteSupplier,
        addPurchase,
        getSupplierPurchases,
      }}
    >
      {children}
    </SuppliersContext.Provider>
  );
}

// Hook personnalisé pour accéder au contexte
export function useSuppliers() {
  const context = useContext(SuppliersContext);

  if (!context) {
    throw new Error(
      "useSuppliers doit être utilisé à l'intérieur de SuppliersProvider.",
    );
  }

  return context;
}
