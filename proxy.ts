import { NextResponse } from "next/server";
import { auth } from "@/app/_lib/auth";
import { AUTH_ROUTES, PROTECTED_ROUTE_PREFIX } from "@/app/_lib/constants";

export const proxy = auth((request) => {
  const { pathname, search } = request.nextUrl;
  const isSignedIn = Boolean(request.auth?.user) && !request.auth?.error;

  if (pathname.startsWith(PROTECTED_ROUTE_PREFIX) && !isSignedIn) {
    const loginUrl = new URL("/login", request.nextUrl);
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (AUTH_ROUTES.includes(pathname) && isSignedIn) {
    return NextResponse.redirect(new URL(PROTECTED_ROUTE_PREFIX, request.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|images|icon.svg|favicon.ico|.*\\.(?:jpg|jpeg|png|svg|webp)$).*)"],
};
