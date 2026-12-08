import { NextResponse } from "next/server";
import {
  backendErrorResponse,
  fetchBackend,
  sessionCookieName,
} from "@/lib/server/backend";

const sessionMaxAge = 60 * 60 * 8;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { detail: "Le corps de la requête doit être un JSON valide." },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { detail: "Les identifiants sont invalides." },
      { status: 422 },
    );
  }

  const username = "username" in payload ? payload.username : undefined;
  const password = "password" in payload ? payload.password : undefined;
  if (
    typeof username !== "string" ||
    username.length < 1 ||
    username.length > 50 ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 128
  ) {
    return NextResponse.json(
      { detail: "Le nom d’utilisateur ou le mot de passe est invalide." },
      { status: 422 },
    );
  }

  let upstream: Response;
  try {
    upstream = await fetchBackend("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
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

  let token: unknown;
  try {
    const body: unknown = await upstream.json();
    if (typeof body === "object" && body !== null && "access_token" in body) {
      token = body.access_token;
    }
  } catch {
    return NextResponse.json(
      { detail: "Le service backend a renvoyé une réponse invalide." },
      { status: 502 },
    );
  }

  if (typeof token !== "string" || token.length === 0) {
    return NextResponse.json(
      { detail: "Le service backend n’a pas fourni de jeton valide." },
      { status: 502 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionMaxAge,
  });
  return response;
}
