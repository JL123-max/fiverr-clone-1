import { apiGet } from "@/lib/api";

export async function tryGetFirstOk<T>(paths: string[]) {
  let lastError: any = null;

  for (const p of paths) {
    try {
      const res = await apiGet<any>(p);
      return { ok: true as const, path: p, res };
    } catch (e: any) {
      lastError = { path: p, error: e };
    }
  }

  return { ok: false as const, lastError };
}
