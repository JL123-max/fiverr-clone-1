import { apiGet } from "@/lib/api";
import GigGrid from "@/components/GigGrid";
import { Gig } from "@/lib/types";

const ENDPOINT = "/api/cong-viec/lay-cong-viec-theo-chi-tiet-loai";

type ApiItem = {
  id: number;
  congViec: Gig; // the real gig object is inside congViec
  tenLoaiCongViec?: string;
  tenNhomChiTietLoai?: string;
  tenChiTietLoai?: string;
};

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ maChiTietLoai: string }>;
}) {
  const { maChiTietLoai } = await params;

  const res = await apiGet<any>(`${ENDPOINT}/${maChiTietLoai}`);

  const items: ApiItem[] = res?.content ?? [];
  const gigs: Gig[] = items.map((x) => x.congViec).filter(Boolean);

  // optional labels from API
  const title =
    items[0]?.tenChiTietLoai ||
    items[0]?.tenNhomChiTietLoai ||
    `Subcategory #${maChiTietLoai}`;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">{title}</h1>

      {gigs.length === 0 ? (
        <div className="rounded-2xl border p-6 text-sm text-gray-600">
          No gigs found for subcategory {maChiTietLoai}.
        </div>
      ) : (
        <GigGrid gigs={gigs} />
      )}
    </div>
  );
}
