import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  backendErrorResponse,
  fetchBackend,
  sessionCookieName,
} from "@/lib/server/backend";

export async function GET() {
  const token = (await cookies()).get(sessionCookieName)?.value;
  if (!token) {
    return NextResponse.json(
      { detail: "Authentification requise." },
      { status: 401 },
    );
  }

  let upstream: Response;
  try {
    upstream = await fetchBackend("/auth/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    return NextResponse.json(
      { detail: "Impossible de joindre le service backend." },
      { status: 502 },
    );
  }

  if (!upstream.ok) {
    return backendErrorResponse(upstream);
  }

  try {
    return NextResponse.json(await upstream.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { detail: "Le service backend a renvoyé une réponse invalide." },
      { status: 502 },
    );
  }
}
