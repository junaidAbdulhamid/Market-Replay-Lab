import { backendFetch, sameOrigin } from "../../../lib/backend";

type Context = { params: Promise<{ path: string[] }> };

const allowed = new Set(["datasets", "strategies", "backtests", "optimization", "paper-ticket", "models", "assistant", "onboarding"]);

async function proxy(request: Request, context: Context) {
  const { path } = await context.params;
  if (!allowed.has(path[0])) return new Response(null, { status: 404 });
  if (request.method !== "GET" && !sameOrigin(request)) return new Response(null, { status: 403 });
  const headers = new Headers();
  const key = request.headers.get("Idempotency-Key");
  if (key) headers.set("Idempotency-Key", key);
  const target = "/api/v1/" + path.map(encodeURIComponent).join("/") + new URL(request.url).search;
  try {
    const response = await backendFetch(target, {
      method: request.method, headers,
      body: request.method === "GET" ? undefined : await request.text(),
    });
    return new Response(response.body, { status: response.status, headers: { "Content-Type": "application/json" } });
  } catch {
    return Response.json({ detail: "Replay API is unavailable" }, { status: 502 });
  }
}

export { proxy as GET, proxy as POST, proxy as PUT };
