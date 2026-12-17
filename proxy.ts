import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const session = await getIronSession<SessionData>(
    request,
    response,
    sessionOptions
  );

  const isLoginPage = request.nextUrl.pathname === "/login";

  if (!session.isLoggedIn && !isLoginPage) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (session.isLoggedIn && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return response;
}

export const config = {
  // 로그인 전에 접근 가능해야 하는 경로(로그인, keepalive API)와 정적 자원은 제외한다.
  matcher: [
    "/((?!api/auth|api/keepalive|_next/static|_next/image|favicon.ico|manifest.webmanifest).*)",
  ],
};
