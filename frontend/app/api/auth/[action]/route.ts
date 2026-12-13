import { cookies } from "next/headers";
import { backendFetch, SESSION_COOKIE, sameOrigin, secureCookies } from "../../../lib/backend";

type Context = { params: Promise<{ action: string }> };

const unavailable = () => Response.json({ detail: "Replay API is unavailable" }, { status: 502 });

export async function POST(request: Request, context: Context) {
  const { action } = await context.params;
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  const jar = await cookies();
  if (action === "logout") {
    try { await backendFetch("/api/v1/auth/logout", { method: "POST" }); } catch { /* the cookie is cleared regardless */ }
    jar.delete(SESSION_COOKIE);
    return new Response(null, { status: 204 });
  }
  if (action !== "login" && action !== "register") return new Response(null, { status: 404 });
  let response: Response;
  try {
    response = await backendFetch("/api/v1/auth/" + action, { method: "POST", body: await request.text(), session: null });
  } catch {
    return unavailable();
  }
  const body = await response.json().catch(() => ({ detail: "Unexpected response from the API" }));
  if (!response.ok) return Response.json(body, { status: response.status });
  jar.set(SESSION_COOKIE, body.token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: body.max_age, secure: secureCookies(request),
  });
  return Response.json({ user: body.user }, { status: response.status });
}

export async function GET(_request: Request, context: Context) {
  const { action } = await context.params;
  if (action !== "me") return new Response(null, { status: 404 });
  try {
    const response = await backendFetch("/api/v1/auth/me");
    return new Response(response.body, { status: response.status, headers: { "Content-Type": "application/json" } });
  } catch {
    return unavailable();
  }
}
