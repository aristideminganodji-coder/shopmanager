"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { isAuthUser, type AuthUser } from "@/lib/auth";
import { SuppliersProvider } from "@/contexts/suppliers-context";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  useEffect(() => {
    let isCurrent = true;

    async function loadSession() {
      setIsCheckingSession(true);
      setSessionError("");

      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (response.status === 401) {
          router.replace("/connexion");
          return;
        }
        if (!response.ok) {
          throw new Error(
            "Le service backend est temporairement indisponible.",
          );
        }

        const currentUser: unknown = await response.json();
        if (!isAuthUser(currentUser)) {
          throw new Error("Le service backend a renvoyé un profil invalide.");
        }
        if (isCurrent) {
          setUser(currentUser);
        }
      } catch {
        if (isCurrent) {
          setSessionError(
            "Impossible de vérifier votre session. Vérifiez que le backend est démarré, puis réessayez.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsCheckingSession(false);
        }
      }
    }

    void loadSession();
    return () => {
      isCurrent = false;
    };
  }, [retryCount, router]);

  const logout = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        setSessionError("La déconnexion a échoué. Réessayez.");
        return;
      }
      router.replace("/connexion");
      router.refresh();
    } catch {
      setSessionError("Impossible de joindre le service de déconnexion.");
    }
  }, [router]);

  return (
    <div className="relative h-screen overflow-hidden bg-slate-50">
      <div
        aria-hidden={!user}
        inert={!user}
        className="flex h-full overflow-hidden"
      >
        {/* Menu latéral */}
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

        {/* Voile de fond sur mobile */}
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={closeSidebar}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          />
        )}

        {/* Zone principale */}
        <div className="flex min-w-0 flex-1 flex-col">
          {user ? (
            <Header
              currentUser={user}
              onMenuClick={openSidebar}
              onLogout={logout}
            />
          ) : null}

          {/* Zone de défilement indépendante */}
          <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
            {sessionError ? (
              <p role="alert" className="mb-4 text-sm text-red-700">
                {sessionError}
              </p>
            ) : null}

            <SuppliersProvider>{children}</SuppliersProvider>
          </main>
        </div>
      </div>

      {!user ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/95 px-4">
          <div className="max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            {isCheckingSession ? (
              <p className="text-sm text-slate-600">
                Vérification de votre session...
              </p>
            ) : (
              <>
                <p role="alert" className="text-sm text-slate-700">
                  {sessionError ||
                    "Votre session a expiré. Veuillez vous reconnecter."}
                </p>
                {sessionError ? (
                  <button
                    type="button"
                    onClick={() => setRetryCount((count) => count + 1)}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Réessayer
                  </button>
                ) : null}
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
