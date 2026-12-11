import { NextResponse, type NextRequest } from "next/server";

import { serviceSlugs } from "@/data/services";

/**
 * Returns a real HTTP 404 for service URLs that don't exist (GC-04.1, FR-04.9).
 *
 * Why this is needed: with Cache Components, a page that calls notFound() at
 * request time still sends status 200 (the 404 page is streamed after the
 * headers). Checking the slug here, before rendering starts, lets us send 404.
 * The check is a list lookup, so it adds no noticeable time.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!serviceSlugs.includes(slug)) {
    // Rewriting to a path with no route renders the custom 404 page.
    return NextResponse.rewrite(new URL("/_404", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/services/:slug",
};
