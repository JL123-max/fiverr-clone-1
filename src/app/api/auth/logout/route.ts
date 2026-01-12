import { NextRequest, NextResponse } from "next/server";

const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "fiverr_token";

export async function POST(req: NextRequest) {
  const url = new URL("/", req.url); // redirect to homepage

  const res = NextResponse.redirect(url, { status: 303 }); // 303 for POST -> GET

  // clear cookie
  res.cookies.delete(AUTH_COOKIE_NAME);
  // (optional) also expire explicitly
  res.cookies.set(AUTH_COOKIE_NAME, "", { path: "/", maxAge: 0 });

  return res;
}

// Optional: if user visits /api/auth/logout in browser (GET), also logout + redirect
export async function GET(req: NextRequest) {
  const url = new URL("/", req.url);
  const res = NextResponse.redirect(url, { status: 302 });

  res.cookies.delete(AUTH_COOKIE_NAME);
  res.cookies.set(AUTH_COOKIE_NAME, "", { path: "/", maxAge: 0 });

  return res;
}
