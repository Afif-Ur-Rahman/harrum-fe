import { NextResponse, type NextRequest } from "next/server";

import { getAuthCookies } from "@/utils/cookies";

import { createHeaders } from "./api";
import { API_URL } from "./constants";
import { canAccessPath, getDefaultRoute, PAGE_ROUTES } from "./utils/permissions";

const NO_AUTH_PATHS = [
  "/auth/login",
  "/auth/signup",
  "/auth/signup/verify-otp",
  "/auth/signup/complete-profile",
  "/auth/forgot-password",
];

const isPublicPath = (pathname: string) =>
  pathname === "/" ||
  pathname === "/robots.txt" ||
  pathname === "/sitemap.xml" ||
  pathname === "/products" ||
  pathname.startsWith("/products/") ||
  pathname === "/collections" ||
  pathname.startsWith("/collections/");

const PUBLIC_PWA_FILES = [
  "/sw.js",
  "/manifest.webmanifest",
  "/manifest.json",
  "/icon.png",
  "/apple-icon.png",
  "/favicon.ico",
];

const APP_PATH_PREFIXES = [...Object.values(PAGE_ROUTES), "/profile"];

const isPathMatch = (pathname: string, paths: string[]) =>
  paths.some(path => pathname === path || pathname.startsWith(`${path}/`));

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sw.js|manifest.webmanifest|manifest.json|icon.png|apple-icon.png|images/|audio/|assets/|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$|.*\\.ico$|.*\\.mp3$|.*\\.mp4$|.*\\.webp$).*)",
  ],
};

const middleware = async (request: NextRequest) => {
  const authCookies = await getAuthCookies();
  const pathname = request.nextUrl.pathname;
  const headers = new Headers(request.headers);
  const token = authCookies?.accessToken;
  const user = authCookies?.user;

  headers.set("x-current-path", pathname);

  if (PUBLIC_PWA_FILES.includes(pathname)) {
    return NextResponse.next();
  }

  if (request.headers.get("next-action") !== null || pathname.startsWith("/api-v1")) {
    return NextResponse.next();
  }

  // Proxy API requests to the backend
  if (pathname.startsWith("/api")) {
    const headersInit = await createHeaders(request.headers);
    const proxyHeaders = new Headers(headersInit);

    try {
      const response = await fetch(new URL(`${pathname}${request.nextUrl.search}`, API_URL), {
        body: request.body,
        method: request.method,
        headers: {
          Authorization: proxyHeaders.get("Authorization") ?? "",
          "Content-Type": proxyHeaders.get("Content-Type") ?? "application/json",
        },
      });
      return response;
    } catch (error) {
      console.error(`Proxy error for ${pathname}:`, error);
      return NextResponse.json(
        { message: "Service unavailable. Please try again later." },
        { status: 503 },
      );
    }
  }

  const isNoAuthRoute = isPathMatch(pathname, NO_AUTH_PATHS);
  const isAuthenticated = Boolean(token && user);

  if (isPublicPath(pathname)) {
    return NextResponse.next({ headers });
  }

  if (isNoAuthRoute) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL(getDefaultRoute(user), request.url));
    }
    return NextResponse.next({ headers });
  }

  if (!isAuthenticated) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  if (isPathMatch(pathname, APP_PATH_PREFIXES) && !canAccessPath(user, pathname)) {
    return NextResponse.redirect(new URL(getDefaultRoute(user), request.url));
  }

  return NextResponse.next({ headers });
};

export default middleware;
