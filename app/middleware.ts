import { NextRequest, NextResponse } from "next/server";

// Supported locales
const locales = ["en", "de", "fr", "fi"];
const defaultLocale = "en";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();

  // Skip next internal routes
  if (
    url.pathname.startsWith("/_next") ||
    url.pathname.includes(".") ||
    url.pathname.startsWith("/api/")
  ) {
    return NextResponse.next();
  }

  // Extract first segment to check if it's already a locale
  const pathnameLocale = url.pathname.split("/")[1];
  if (locales.includes(pathnameLocale)) {
    return NextResponse.next(); // Already a locale, do nothing
  }

  // Detect user language from Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  const userLocale =
    acceptLanguage?.split(",")[0].split("-")[0].toLowerCase() || defaultLocale;

  // Use user locale if supported, otherwise fallback
  const locale = locales.includes(userLocale) ? userLocale : defaultLocale;

  // Redirect to /locale/whatever-path
  url.pathname = `/${locale}${url.pathname}`;
  return NextResponse.redirect(url);
}

// Apply middleware to all routes except Next.js internals
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
