import { NextRequest, NextResponse } from "next/server";

const API_BASE = process.env.FIVERR_API_BASE!;
const CYBERSOFT_TOKEN = process.env.CYBERSOFT_TOKEN!;
const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "fiverr_token";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const r = await fetch(`${API_BASE}/api/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      tokenCybersoft: CYBERSOFT_TOKEN,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const data = await r.json();
  if (!r.ok) return NextResponse.json(data, { status: r.status });

  const token = data?.content?.token;
  if (!token) {
    return NextResponse.json({ message: "Missing data.content.token" }, { status: 500 });
  }

  const res = NextResponse.json({ ok: true, user: data.content.user });

  res.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production", // IMPORTANT for localhost
    path: "/",
  });

  return res;
}
