import CategoryMegaMenu from "@/components/CategoryMegaMenu";
import { apiGet } from "@/lib/api";

const MENU_ENDPOINT = "/api/cong-viec/lay-menu-loai-cong-viec";

type MenuItem = {
  id: number;
  tenLoaiCongViec: string;
  dsNhomChiTietLoai: {
    id: number;
    tenNhom: string;
    hinhAnh: string;
    dsChiTietLoai: { id: number; tenChiTiet: string }[];
  }[];
};

export default async function HomePage() {
  const res = await apiGet<any>(MENU_ENDPOINT);
  const menu: MenuItem[] = res?.content ?? [];

  const quickChipsRaw =
  menu.flatMap((c) =>
    (c.dsNhomChiTietLoai ?? []).flatMap((g) => g.dsChiTietLoai ?? [])
  ) ?? [];

const quickChips = Array.from(
  new Map(quickChipsRaw.map((x) => [x.id, x])).values()
).slice(0, 12);


  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-200/40 blur-2xl" />
        <div className="absolute -left-20 -bottom-24 h-64 w-64 rounded-full bg-indigo-200/40 blur-2xl" />

        <div className="relative max-w-2xl space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Find the right freelance service,{" "}
            <span className="text-emerald-600">right away</span>
          </h1>
          <p className="text-slate-600">
            Search gigs, view details, read reviews, and manage orders with a clean Fiverr-style UX.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {quickChips.map((x) => (
  <a key={x.id} href={`/subcategories/${x.id}`} className="...">
    {x.tenChiTiet}
  </a>
))}

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Fast search", desc: "Search gigs with pagination and filters." },
          { title: "Real orders", desc: "View rented jobs and their status." },
          { title: "Reviews & ratings", desc: "See feedback right on the gig page." },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="text-sm font-semibold text-slate-900">{f.title}</div>
            <div className="mt-2 text-sm text-slate-600">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Explore categories</h2>
          <div className="text-sm text-slate-500">Curated from API</div>
        </div>

        <CategoryMegaMenu menu={menu} />
      </section>
    </div>
  );
}
