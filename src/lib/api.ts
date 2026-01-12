type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type ApiFetchOptions = {
  method?: Method;
  body?: any;
  query?: Record<string, string | number | boolean | undefined>;
};

function withQuery(url: string, query?: ApiFetchOptions["query"]) {
  if (!query) return url;
  const u = new URL(url, "http://local");
  Object.entries(query).forEach(([k, v]) => {
    if (v === undefined) return;
    u.searchParams.set(k, String(v));
  });
  return u.pathname + u.search;
}

function isServer() {
  return typeof window === "undefined";
}

/**
 * If running on SERVER:
 *   call real backend: https://fiverrnew.cybersoft.edu.vn + path
 * If running on CLIENT:
 *   call Next proxy: /api/proxy + path
 *
 * IMPORTANT:
 * path should start with "/api/..."
 */
export async function apiFetch<T>(path: string, opts: ApiFetchOptions = {}): Promise<T> {
  const method = opts.method ?? "GET";

  const qPath = withQuery(path.startsWith("/") ? path : `/${path}`, opts.query);

  const url = isServer()
    ? `${process.env.FIVERR_API_BASE || "https://fiverrnew.cybersoft.edu.vn"}${qPath}`
    : `/api/proxy${qPath}`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // ✅ server calls backend directly -> must include tokenCybersoft header
  if (isServer()) {
    headers["tokenCybersoft"] = process.env.CYBERSOFT_TOKEN || "";
    // We do NOT attach Authorization here because cookie is httpOnly;
    // protected calls should be done via your Next proxy route if needed.
  }

  const res = await fetch(url, {
    method,
    headers,
    body: method === "GET" ? undefined : JSON.stringify(opts.body ?? {}),
    cache: "no-store",
  });

  const data = await res.json();
  if (!res.ok) throw data;
  return data as T;
}

export const apiGet = <T>(path: string, query?: ApiFetchOptions["query"]) =>
  apiFetch<T>(path, { method: "GET", query });

export const apiPost = <T>(path: string, body?: any) =>
  apiFetch<T>(path, { method: "POST", body });
