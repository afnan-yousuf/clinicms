import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function proxy(request) {
  const token = request.cookies.get("token")?.value;
  console.log(token);
  const session = await verifyToken(token);

  console.log(session);

  const pathname = request.nextUrl.pathname;

  // Authentication check
  if (!session) {
    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }

  // Role-based authorization
  if (
    pathname.startsWith("/dashboard") &&
    session.role !== "admin"
  ) {
    return NextResponse.redirect(
      new URL("/unauthorized", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/patients/:path*"
  ]
};