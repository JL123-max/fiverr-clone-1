import { NextRequest } from "next/server";

const API_BASE = process.env.FIVERR_API_BASE || "https://fiverrnew.cybersoft.edu.vn";
const CYBERSOFT_TOKEN = process.env.CYBERSOFT_TOKEN || "";
const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "fiverr_token";

function getCookieValue(cookieHeader: string | null, name: string) {
  if (!cookieHeader) return null;

  // cookieHeader: "a=1; fiverr_token=XYZ; b=2"
  const parts = cookieHeader.split(";").map((p) => p.trim());
  for (const p of parts) {
    const eq = p.indexOf("=");
    if (eq === -1) continue;
    const k = p.slice(0, eq).trim();
    const v = p.slice(eq + 1);
    if (k === name) return decodeURIComponent(v);
  }
  return null;
}

function buildTargetUrl(req: NextRequest, pathParts: string[]) {
  const targetPath = pathParts.join("/");
  const url = new URL(req.url);

  const target = new URL(`${API_BASE}/${targetPath}`);
  target.search = url.search;
  return target.toString();
}

async function forward(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;

  const cookieHeader = req.headers.get("cookie");
  const token = getCookieValue(cookieHeader, AUTH_COOKIE_NAME);

  const targetUrl = buildTargetUrl(req, path);

  const headers = new Headers(req.headers);

  // ✅ swagger requires this exact name:
  headers.set("tokenCybersoft", CYBERSOFT_TOKEN);

  if (token) headers.set("Authorization", `Bearer ${token}`);

  headers.delete("host");
  headers.delete("origin");
  headers.delete("referer");
  headers.delete("content-length");

  const method = req.method.toUpperCase();
  const hasBody = !["GET", "HEAD"].includes(method);

  const res = await fetch(targetUrl, {
    method,
    headers,
    body: hasBody ? await req.arrayBuffer() : undefined,
    cache: "no-store",
  });

  const body = await res.arrayBuffer();
  const outHeaders = new Headers(res.headers);
  outHeaders.delete("content-encoding");
  outHeaders.delete("transfer-encoding");

  return new Response(body, { status: res.status, headers: outHeaders });
}

export const GET = forward;
export const POST = forward;
export const PUT = forward;
export const PATCH = forward;
export const DELETE = forward;
