import { cookies } from "next/headers";

const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "fiverr_token";

export async function getToken() {
  const store = await cookies(); // ✅ cookies() returns Promise in your Next
  return store.get(AUTH_COOKIE_NAME)?.value ?? null;
}

export async function isLoggedIn() {
  return !!(await getToken());
}
