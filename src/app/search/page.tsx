import Link from "next/link";
import { apiGet } from "@/lib/api";
import GigGrid from "@/components/GigGrid";
import { Gig } from "@/lib/types";

const ENDPOINT = "/api/cong-viec/phan-trang-tim-kiem";

type PagedContent<T> = {
  data?: T[];
  totalRow?: number;
  totalRows?: number;
  total?: number;
  pageIndex?: number;
  pageSize?: number;
};

function toInt(v: string | undefined, fallback: number) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

function makeQuery(params: {
  keyword: string;
  pageIndex: number;
  pageSize: number;
}) {
  const q = new URLSearchParams();
  if (params.keyword) q.set("keyword", params.keyword);
  q.set("pageIndex", String(params.pageIndex));
  q.set("pageSize", String(params.pageSize));
  return `/search?${q.toString()}`;
}

// show: 1 … 4 5 6 … 20
function buildPageItems(current: number, total: number) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "...")[] = [];
  const left = Math.max(1, current - 1);
  const right = Math.min(total, current + 1);

  pages.push(1);

  if (left > 2) pages.push("...");
  for (let p = left; p <= right; p++) {
    if (p !== 1 && p !== total) pages.push(p);
  }
  if (right < total - 1) pages.push("...");

  pages.push(total);

  // de-dupe consecutive "..."
  const cleaned: (number | "...")[] = [];
  for (const x of pages) {
    if (x === "..." && cleaned[cleaned.length - 1] === "...") continue;
    cleaned.push(x);
  }
  return cleaned;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ keyword?: string; pageIndex?: string; pageSize?: string }>;
}) {
  const sp = await searchParams;

  const keyword = (sp.keyword || "").trim();
  const pageIndex = toInt(sp.pageIndex, 1); // must be > 0
  const pageSize = toInt(sp.pageSize, 12);  // must be > 0

  let gigs: Gig[] = [];
  let totalRow = 0;

  try {
    const res = await apiGet<any>(ENDPOINT, { pageIndex, pageSize, keyword });

    const content: PagedContent<any> | any[] = res?.content ?? [];
    const rows = Array.isArray(content)
      ? content
      : Array.isArray(content.data)
      ? content.data
      : [];

    gigs = rows.map((x: any) => x?.congViec ?? x).filter(Boolean);

    if (!Array.isArray(content)) {
      totalRow =
        content.totalRow ??
        content.totalRows ??
        content.total ??
        rows.length;
    } else {
      totalRow = rows.length;
    }
  } catch {
    gigs = [];
    totalRow = 0;
  }

  const totalPages = totalRow > 0 ? Math.ceil(totalRow / pageSize) : 1;
  const pages = buildPageItems(pageIndex, totalPages);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold">Search</h1>
          <div className="text-sm text-gray-600">
            Keyword: <span className="font-medium">{keyword || "(none)"}</span>
          </div>
        </div>

        {/* page size selector */}
        <div className="flex items-center gap-2">
          <div className="text-sm text-gray-600">Page size</div>
          <div className="flex gap-2">
            {[12, 24, 48].map((size) => (
              <Link
                key={size}
                href={makeQuery({ keyword, pageIndex: 1, pageSize: size })}
                className={`rounded-md border px-3 py-2 text-sm hover:bg-gray-50 ${
                  pageSize === size ? "bg-gray-50 font-semibold" : ""
                }`}
              >
                {size}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {gigs.length === 0 ? (
        <div className="rounded-2xl border p-6 text-sm text-gray-600">
          No results.
        </div>
      ) : (
        <>
          <GigGrid gigs={gigs} />

          {/* pagination */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-gray-600">
              Page <span className="font-medium">{pageIndex}</span> /{" "}
              <span className="font-medium">{totalPages}</span>
              {totalRow ? (
                <>
                  {" "}· Total <span className="font-medium">{totalRow}</span>
                </>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                className={`rounded-md border px-3 py-2 text-sm hover:bg-gray-50 ${
                  pageIndex <= 1 ? "pointer-events-none opacity-50" : ""
                }`}
                href={makeQuery({ keyword, pageIndex: Math.max(1, pageIndex - 1), pageSize })}
              >
                Prev
              </Link>

              {pages.map((p, idx) =>
                p === "..." ? (
                  <span key={`dots-${idx}`} className="px-2 text-sm text-gray-500">
                    …
                  </span>
                ) : (
                  <Link
                    key={p}
                    href={makeQuery({ keyword, pageIndex: p, pageSize })}
                    className={`rounded-md border px-3 py-2 text-sm hover:bg-gray-50 ${
                      p === pageIndex ? "bg-black text-white border-black" : ""
                    }`}
                  >
                    {p}
                  </Link>
                )
              )}

              <Link
                className={`rounded-md border px-3 py-2 text-sm hover:bg-gray-50 ${
                  pageIndex >= totalPages ? "pointer-events-none opacity-50" : ""
                }`}
                href={makeQuery({ keyword, pageIndex: Math.min(totalPages, pageIndex + 1), pageSize })}
              >
                Next
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
