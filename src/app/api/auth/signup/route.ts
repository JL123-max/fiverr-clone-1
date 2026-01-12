import { NextRequest } from "next/server";
import { ApiResponse } from "@/lib/types";

const API_BASE = process.env.FIVERR_API_BASE!;
const CYBERSOFT_TOKEN = process.env.CYBERSOFT_TOKEN!;

// Common Cybersoft signup endpoint (adjust if swagger differs)
const SIGNUP_ENDPOINT = "/api/auth/signup";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const res = await fetch(`${API_BASE}${SIGNUP_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      TokenCybersoft: CYBERSOFT_TOKEN,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const data = (await res.json()) as ApiResponse<any>;
  return Response.json(data, { status: res.status });
}
