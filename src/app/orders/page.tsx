import Link from "next/link";
import { apiGet } from "@/lib/api";

type ThueCongViec = {
  id: number;
  maCongViec: number;
  maNguoiThue: number;
  ngayThue: string;
  hoanThanh: boolean;
};

type GigLite = {
  id: number;
  tenCongViec?: string;
  giaTien?: number;
  hinhAnh?: string;
  saoCongViec?: number;
};

function toInt(v: string | undefined, fallback: number) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

function makeUrl(pageIndex: number, pageSize: number) {
  const q = new URLSearchParams();
  q.set("pageIndex", String(pageIndex));
  q.set("pageSize", String(pageSize));
  return `/orders?${q.toString()}`;
}

function pickGig(content: any): any | null {
  if (!content) return null;

  // 1) { congViec: {...} }
  if (content.congViec) return content.congViec;

  // 2) gig is directly in content
  if (content.tenCongViec || content.giaTien || content.hinhAnh) return content;

  // 3) array forms
  if (Array.isArray(content)) {
    const first = content[0];
    if (first?.congViec) return first.congViec;
    if (first?.tenCongViec || first?.giaTien || first?.hinhAnh) return first;
  }

  // 4) nested
  if (content.content) return pickGig(content.content);

  return null;
}

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ pageIndex?: string; pageSize?: string }>;
}) {
  const sp = await searchParams;

  const pageIndex = toInt(sp.pageIndex, 1);
  const pageSize = toInt(sp.pageSize, 20);

  // ✅ Orders endpoint you confirmed
  const res = await apiGet<any>("/api/thue-cong-viec/phan-trang-tim-kiem", {
    pageIndex,
    pageSize,
    keyword: "",
  });

  const content = res?.content;
  const rows: ThueCongViec[] = content?.data ?? [];

  const totalRow: number = content?.totalRow ?? rows.length;
  const totalPages = totalRow > 0 ? Math.ceil(totalRow / pageSize) : 1;

  // ✅ Batch fetch gig details for this page
  const gigIds = Array.from(new Set(rows.map((o) => o.maCongViec).filter(Boolean)));

  const gigMap = new Map<number, GigLite>();

  const gigResults = await Promise.allSettled(
    gigIds.map(async (id) => {
      const r = await apiGet<any>(`/api/cong-viec/lay-cong-viec-chi-tiet/${id}`);
      const gig = pickGig(r?.content ?? r);
      return { id, gig };
    })
  );

  for (const gr of gigResults) {
    if (gr.status === "fulfilled" && gr.value?.gig) {
      const g = gr.value.gig;
      gigMap.set(gr.value.id, {
        id: gr.value.id,
        tenCongViec: g.tenCongViec,
        giaTien: g.giaTien,
        hinhAnh: g.hinhAnh,
        saoCongViec: g.saoCongViec,
      });
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold">Orders</h1>
        <div className="text-sm text-gray-600">
          Total: <span className="font-medium">{totalRow}</span> · Page{" "}
          <span className="font-medium">{pageIndex}</span> /{" "}
          <span className="font-medium">{totalPages}</span>
        </div>
      </div>

      {/* page size */}
      <div className="flex items-center gap-2">
        <div className="text-sm text-gray-600">Page size</div>
        {[10, 20, 50].map((s) => (
          <Link
            key={s}
            href={makeUrl(1, s)}
            className={`rounded-full border px-3 py-1 text-sm hover:bg-gray-50 ${
              pageSize === s ? "bg-gray-50 font-semibold" : ""
            }`}
          >
            {s}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border bg-white p-6 text-sm text-gray-600">
          No orders found.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-white">
          <div className="grid grid-cols-12 gap-2 border-b bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-600">
            <div className="col-span-3">Order</div>
            <div className="col-span-5">Gig</div>
            <div className="col-span-2">Renter</div>
            <div className="col-span-1">Date</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          <div className="divide-y">
            {rows.map((o) => {
              const gig = gigMap.get(o.maCongViec);

              const statusLabel = o.hoanThanh ? "Completed" : "In progress";
              const statusClass = o.hoanThanh
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-yellow-50 text-yellow-700 border-yellow-200";

              return (
                <div key={o.id} className="grid grid-cols-12 gap-2 px-4 py-4 text-sm">
                  <div className="col-span-12 font-semibold text-gray-900 sm:col-span-3">
                    Order #{o.id}
                  </div>

                  <div className="col-span-12 sm:col-span-5">
                    <Link
                      href={`/gigs/${o.maCongViec}`}
                      className="flex items-center gap-3 hover:opacity-90"
                    >
                      <div className="h-12 w-16 overflow-hidden rounded-lg border bg-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt={gig?.tenCongViec || `Gig #${o.maCongViec}`}
                          src={gig?.hinhAnh || "https://placehold.co/160x120"}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="line-clamp-1 font-medium text-gray-900">
                          {gig?.tenCongViec || `View gig #${o.maCongViec}`}
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs text-gray-600">
                          <span>ID: {o.maCongViec}</span>
                          {gig?.giaTien !== undefined ? (
                            <span className="font-semibold text-gray-900">${gig.giaTien}</span>
                          ) : (
                            <span>—</span>
                          )}
                          {gig?.saoCongViec !== undefined ? (
                            <span>⭐ {gig.saoCongViec}</span>
                          ) : null}
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="col-span-6 text-gray-700 sm:col-span-2">
                    User #{o.maNguoiThue}
                  </div>

                  <div className="col-span-6 text-gray-700 sm:col-span-1">
                    {o.ngayThue}
                  </div>

                  <div className="col-span-12 sm:col-span-1 sm:text-right">
                    <span className={`inline-flex rounded-full border px-2 py-1 text-xs ${statusClass}`}>
                      {statusLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* pagination */}
      <div className="flex items-center justify-between pt-2">
        <Link
          href={makeUrl(Math.max(1, pageIndex - 1), pageSize)}
          className={`rounded-full border px-4 py-2 text-sm hover:bg-gray-50 ${
            pageIndex <= 1 ? "pointer-events-none opacity-50" : ""
          }`}
        >
          Prev
        </Link>

        <Link
          href={makeUrl(Math.min(totalPages, pageIndex + 1), pageSize)}
          className={`rounded-full border px-4 py-2 text-sm hover:bg-gray-50 ${
            pageIndex >= totalPages ? "pointer-events-none opacity-50" : ""
          }`}
        >
          Next
        </Link>
      </div>
    </div>
  );
}
