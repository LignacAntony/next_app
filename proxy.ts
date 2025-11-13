import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const headerValue = req.headers.get("Authorization");
  if (headerValue) {
    const [, token] = headerValue.split(" ");
    console.log(token);
  } else {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL("/errors/page-404", req.url));
}

export const config = {
  matcher: ["/api/:path*"],
};