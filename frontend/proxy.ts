import { NextRequest, NextResponse } from "next/server";

const PUBLIC = ["/login", "/signup", "/api/auth/login", "/api/auth/register"];

/** Pages and API routes require a session cookie. FastAPI validates the session itself. */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (PUBLIC.includes(pathname) || request.cookies.has("mrl_session")) return NextResponse.next();
  if (pathname.startsWith("/api/")) return NextResponse.json({ detail: "Sign in to continue" }, { status: 401 });
  const login = new URL("/login", request.url);
  if (pathname !== "/") login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|styles.css|workbench.css|engine-style|onboarding.css).*)"],
};
