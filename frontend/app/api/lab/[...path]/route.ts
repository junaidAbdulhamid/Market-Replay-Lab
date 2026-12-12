type Context = { params: Promise<{ path: string[] }> };

async function proxy(request: Request, context: Context) {
  const { path } = await context.params;
  const allowed = new Set(["datasets", "strategies", "backtests", "optimization", "paper-ticket"]);
  if (!allowed.has(path[0])) return new Response(null, { status: 404 });
  const base = process.env.MARKET_REPLAY_API_URL ?? "http://127.0.0.1:8000";
  const url = new URL("/api/v1/" + path.map(encodeURIComponent).join("/"), base);
  url.search = new URL(request.url).search;
  const headers = new Headers({ "Content-Type": "application/json" });
  if (request.method === "POST" && request.headers.has("origin") && request.headers.get("origin") !== new URL(request.url).origin)
    return new Response(null, {status:403});
  const token = process.env.MARKET_API_TOKEN;
  if (token) headers.set("Authorization", "Bearer " + token);
  const key = request.headers.get("Idempotency-Key");
  if (key) headers.set("Idempotency-Key", key);
  try {
    const response = await fetch(url, {
      method: request.method,
      body: request.method === "POST" ? await request.text() : undefined,
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(180_000),
    });
    return new Response(response.body, {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return Response.json({ detail: "Replay API is unavailable" }, { status: 502 });
  }
}

export { proxy as GET, proxy as POST };
