const userRoles = ["proprietaire", "caissier", "magasinier", "comptable"] as const;

export type UserRole = (typeof userRoles)[number];

export interface AuthUser {
  id: number;
  username: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
}

export const roleLabels: Record<UserRole, string> = {
  proprietaire: "Propriétaire",
  caissier: "Caissier",
  magasinier: "Magasinier",
  comptable: "Comptable",
};

export function isAuthUser(value: unknown): value is AuthUser {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "username" in value &&
    typeof value.username === "string" &&
    "full_name" in value &&
    typeof value.full_name === "string" &&
    "role" in value &&
    typeof value.role === "string" &&
    userRoles.some((role) => role === value.role) &&
    "is_active" in value &&
    typeof value.is_active === "boolean"
  );
}
