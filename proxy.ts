import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@services/firebase-back";
import getUser from "@services/get-user";

export async function proxy(req: NextRequest) {
  const headerValue = req.headers.get("Authorization");
  if (headerValue) {
    const [, token] = headerValue.split(/\s+/);
    try {
      const decodedToken = await adminAuth.verifyIdToken(token, true);
      const user = await getUser(decodedToken.uid);
      req.headers.set("X-User-Email", user.email ?? "");
      req.headers.set("X-User-Id", user.uid);
    } catch (error) {
      return new NextResponse(null, { status: 401 });
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};