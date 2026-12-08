import { NextResponse } from "next/server";

export const sessionCookieName = "shopmanager_session";

const backendOrigin = (
  process.env.BACKEND_API_URL ?? "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export function fetchBackend(
  path: "/auth/login" | "/auth/me",
  init: RequestInit,
): Promise<Response> {
  return fetch(`${backendOrigin}${path}`, {
    ...init,
    cache: "no-store",
    redirect: "error",
  });
}

export async function backendErrorResponse(
  response: Response,
): Promise<NextResponse> {
  let detail = "Le service backend a renvoyé une réponse invalide.";

  try {
    const body: unknown = await response.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "detail" in body &&
      typeof body.detail === "string"
    ) {
      detail = body.detail;
    }
  } catch {
    // Keep an explicit generic message when the backend response is not JSON.
  }

  const status = response.status >= 500 ? 502 : response.status;
  if (status === 502) {
    detail = "Le service backend est temporairement indisponible.";
  }

  return NextResponse.json({ detail }, { status });
}
