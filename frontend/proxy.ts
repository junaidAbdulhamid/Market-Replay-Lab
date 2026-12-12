import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual, createHash } from "node:crypto";

export function proxy(request: NextRequest) {
  const credential = process.env.MARKET_WORKSPACE_CREDENTIAL;
  if (!credential) {
    if ((process.env.NODE_ENV !== "production" || process.env.MARKET_LOCAL_PREVIEW === "1") && ["127.0.0.1", "localhost", "[::1]"].includes(request.nextUrl.hostname)) return NextResponse.next();
    return new NextResponse("Configure workspace authentication before remote access.", {status:503});
  }
  const expected = "Basic " + Buffer.from(credential).toString("base64");
  const hash = (s:string) => createHash("sha256").update(s).digest();
  if (!timingSafeEqual(hash(expected), hash(request.headers.get("authorization") ?? "")))
    return new NextResponse("Workspace sign-in required.", {status:401, headers:{"WWW-Authenticate":'Basic realm="Market Replay Lab"'}});
  return NextResponse.next();
}
