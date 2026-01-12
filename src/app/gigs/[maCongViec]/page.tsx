import { apiGet } from "@/lib/api";

const DETAIL = "/api/cong-viec/lay-cong-viec-chi-tiet";

function pickGig(content: any) {
  if (!content) return null;
  if (content.congViec) return content.congViec;
  if (content.tenCongViec || content.moTa || content.giaTien) return content;
  if (Array.isArray(content)) {
    const first = content[0];
    if (first?.congViec) return first.congViec;
    if (first?.tenCongViec || first?.moTa || first?.giaTien) return first;
  }
  if (content.content) return pickGig(content.content);
  return null;
}

type CommentLite = {
  id?: number;
  maCongViec?: number;
  maNguoiBinhLuan?: number;
  tenNguoiBinhLuan?: string;
  avatar?: string;
  ngayBinhLuan?: string;
  noiDung?: string;
  saoBinhLuan?: number;
};

function normalizeComments(payload: any): CommentLite[] {
  const content = payload?.content ?? payload;

  // common shapes: content is array OR content.data is array
  const rows = Array.isArray(content) ? content : Array.isArray(content?.data) ? content.data : [];

  return rows.map((x: any) => ({
    id: x?.id,
    maCongViec: x?.maCongViec,
    maNguoiBinhLuan: x?.maNguoiBinhLuan,
    tenNguoiBinhLuan: x?.tenNguoiBinhLuan ?? x?.tenNguoiDung ?? x?.ten,
    avatar: x?.avatar ?? x?.hinhAnh,
    ngayBinhLuan: x?.ngayBinhLuan ?? x?.ngay,
    noiDung: x?.noiDung ?? x?.content ?? x?.binhLuan,
    saoBinhLuan: x?.saoBinhLuan ?? x?.sao ?? x?.rating,
  }));
}

async function fetchComments(maCongViec: string) {
  // Try common endpoints (use the first that works)
  const candidates = [
    `/api/binh-luan/lay-binh-luan-theo-cong-viec/${maCongViec}`,
    `/api/binh-luan/lay-binh-luan-theo-ma-cong-viec/${maCongViec}`,
    `/api/binh-luan/lay-binh-luan/${maCongViec}`,
    `/api/binh-luan/phan-trang-tim-kiem?pageIndex=1&pageSize=50&maCongViec=${maCongViec}`,
    `/api/binh-luan/phan-trang-tim-kiem?pageIndex=1&pageSize=50&keyword=&maCongViec=${maCongViec}`,
  ];

  let last: any = null;
  for (const url of candidates) {
    try {
      const res = await apiGet<any>(url);
      return { ok: true as const, endpoint: url, comments: normalizeComments(res) };
    } catch (e) {
      last = { url, error: e };
    }
  }

  return { ok: false as const, last };
}

function Stars({ value }: { value: number }) {
  const v = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < v ? "text-yellow-500" : "text-gray-300"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default async function GigDetailPage({
  params,
}: {
  params: Promise<{ maCongViec: string }>;
}) {
  const { maCongViec } = await params;

  // fetch gig + comments in parallel
  const [rawGig, commentResult] = await Promise.all([
    apiGet<any>(`${DETAIL}/${maCongViec}`).catch((e) => e),
    fetchComments(maCongViec),
  ]);

  const gig = pickGig(rawGig?.content ?? rawGig);

  if (!gig) {
    return (
      <div className="space-y-3">
        <h1 className="text-xl font-bold">Gig not found</h1>
        <pre className="max-h-[60vh] overflow-auto rounded-2xl border bg-gray-50 p-4 text-xs">
{JSON.stringify(rawGig, null, 2)}
        </pre>
      </div>
    );
  }

  const rating = Number(gig.saoCongViec ?? 0);
  const reviewCount = Number(gig.danhGia ?? 0);

  const comments = commentResult.ok ? commentResult.comments : [];
  const avgFromComments =
    comments.length > 0
      ? comments.reduce((s, c) => s + Number(c.saoBinhLuan ?? 0), 0) / comments.length
      : null;

  const displayRating = reviewCount > 0 ? rating : avgFromComments ?? rating;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
      {/* LEFT */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{gig.tenCongViec}</h1>

        {/* rating row */}
        <div className="flex items-center gap-3 text-sm text-gray-700">
          <Stars value={displayRating} />
          <span className="font-semibold text-gray-900">{displayRating?.toFixed?.(1) ?? displayRating}</span>
          <span className="text-gray-500">({reviewCount || comments.length} reviews)</span>
        </div>

        {/* image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={gig.tenCongViec || "Gig"}
          src={gig.hinhAnh || "https://placehold.co/1200x800"}
          className="w-full rounded-2xl border object-cover"
        />

        {/* description */}
        <div className="rounded-2xl border bg-white p-5">
          <div className="text-sm font-semibold text-gray-800">About this gig</div>
          <p className="mt-2 whitespace-pre-line text-sm text-gray-700">
            {gig.moTa || "No description"}
          </p>
        </div>

        {/* COMMENTS / REVIEWS */}
        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-gray-800">
              Reviews ({reviewCount || comments.length})
            </div>
            <div className="text-xs text-gray-500">
              {commentResult.ok ? "Loaded" : "Not available"}
            </div>
          </div>

          {comments.length === 0 ? (
            <div className="mt-3 text-sm text-gray-600">
              No comments found for this gig.
              {!commentResult.ok ? (
                <details className="mt-3 rounded-xl border bg-gray-50 p-3">
                  <summary className="cursor-pointer text-xs font-semibold text-gray-700">
                    Debug comment API (click)
                  </summary>
                  <pre className="mt-2 max-h-[40vh] overflow-auto text-xs">
{JSON.stringify(commentResult.last, null, 2)}
                  </pre>
                </details>
              ) : null}
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {comments.slice(0, 20).map((c, idx) => (
                <div key={c.id ?? idx} className="rounded-xl border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.avatar || "https://placehold.co/64x64"}
                        alt={c.tenNguoiBinhLuan || "User"}
                        className="h-9 w-9 rounded-full border object-cover"
                      />
                      <div>
                        <div className="text-sm font-semibold text-gray-900">
                          {c.tenNguoiBinhLuan || `User #${c.maNguoiBinhLuan ?? "—"}`}
                        </div>
                        <div className="text-xs text-gray-500">{c.ngayBinhLuan || ""}</div>
                      </div>
                    </div>

                    <div className="text-sm">
                      <Stars value={Number(c.saoBinhLuan ?? 0)} />
                    </div>
                  </div>

                  <p className="mt-3 whitespace-pre-line text-sm text-gray-700">
                    {c.noiDung || "—"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT */}
      <aside className="space-y-3">
        <div className="rounded-2xl border bg-white p-5">
          <div className="text-sm text-gray-600">Starting at</div>
          <div className="mt-1 text-3xl font-bold">${gig.giaTien ?? "-"}</div>

          <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
            <span>⭐ {gig.saoCongViec ?? "-"}</span>
            <span>{gig.danhGia ?? 0} reviews</span>
          </div>

          <button className="mt-4 w-full rounded-full bg-black py-2 text-sm font-medium text-white hover:opacity-90">
            Continue
          </button>
        </div>

        <div className="rounded-2xl border bg-white p-5 text-sm text-gray-700">
          <div className="font-semibold">Quick info</div>
          <div className="mt-2 space-y-1">
            <div>🆔 ID: {gig.id ?? maCongViec}</div>
            <div>⏱ Delivery: {gig.thoiGianHoanThanh ?? "—"} days</div>
            <div>⭐ Rating: {gig.saoCongViec ?? "—"}</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
