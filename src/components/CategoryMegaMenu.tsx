import Link from "next/link";

type MenuItem = {
    id: number;
    tenLoaiCongViec: string;
    dsNhomChiTietLoai: {
        id: number;
        tenNhom: string;
        hinhAnh?: string;
        dsChiTietLoai: { id: number; tenChiTiet: string }[];
    }[];
};

const EMOJI: Record<string, string> = {
    "Graphics & Design": "🎨",
    "Digital Marketing": "📣",
    "Writing & Translation": "✍️",
    "Video & Animation": "🎬",
    "Music & Audio": "🎧",
    "Programming & Tech": "💻",
    Business: "📊",
    Lifestyle: "🌿",
    Photography: "📷",
    Testing: "🧪",
};

function pickEmoji(name: string) {
    return EMOJI[name] || "✨";
}

export default function CategoryMegaMenu({ menu }: { menu: MenuItem[] }) {
    return (
        <div className="grid gap-5 md:grid-cols-2">
            {menu.map((cat) => {
                const emoji = pickEmoji(cat.tenLoaiCongViec);

                // keep UI dense (avoid huge empty cards)
                const groups = (cat.dsNhomChiTietLoai ?? []).slice(0, 4);

                const firstDetailId =
                    cat.dsNhomChiTietLoai?.[0]?.dsChiTietLoai?.[0]?.id;
                return (
                    <section
                        key={cat.id}
                        className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-lg"
                    >
                        {/* header strip */}
                        <div className="flex items-center justify-between border-b bg-linear-to-r from-emerald-50 to-indigo-50 px-5 py-4">
                            <div className="flex items-center gap-3">
                                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white shadow-sm">
                                    <span className="text-xl">{emoji}</span>
                                </div>

                                <div>
                                    <h3 className="text-base font-extrabold text-zinc-900">
                                        {cat.tenLoaiCongViec}
                                    </h3>
                                    <div className="text-xs text-zinc-500">
                                        Explore popular subcategories
                                    </div>
                                </div>
                            </div>

                            <Link
                                href={firstDetailId ? `/subcategories/${firstDetailId}` : "/"}
                                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
                            >
                                View gigs
                            </Link>

                        </div>

                        {/* content */}
                        <div className="p-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                {groups.map((g) => (
                                    <div key={g.id} className="space-y-2">
                                        <div className="text-xs font-bold uppercase tracking-wide text-zinc-700">
                                            {g.tenNhom}
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {(g.dsChiTietLoai ?? []).slice(0, 6).map((x) => (
                                                <Link
                                                    key={`${g.id}-${x.id}`}
                                                    href={`/subcategories/${x.id}`}
                                                    className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-lg transition hover:-translate-y-1px hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
                                                >
                                                    {x.tenChiTiet}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* subtle footer */}
                            <div className="mt-5 flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3">
                                <div className="text-xs text-zinc-600">
                                    Tip: click a chip to view gigs
                                </div>
                                <div className="text-xs font-semibold text-emerald-700">
                                    {groups.reduce((s, g) => s + (g.dsChiTietLoai?.length ?? 0), 0)} subcategories
                                </div>
                            </div>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
