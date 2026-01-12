import Link from "next/link";
import { Gig } from "@/lib/types";

export default function GigCard({ gig }: { gig: Gig }) {
  const id = (gig.id ?? gig.maCongViec ?? 0) as number;

  return (
    <Link
      href={`/gigs/${id}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-4/3 w-full bg-zinc-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={gig.tenCongViec || "Gig"}
          src={gig.hinhAnh || "https://placehold.co/600x450"}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
        />

        <div className="absolute left-3 top-3 rounded-full bg-linear-to-r from-emerald-600 to-teal-500 px-3 py-1 text-xs font-semibold text-white shadow">
          Popular
        </div>

        <div className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-900 shadow">
          ⭐ {gig.saoCongViec ?? "-"}
        </div>
      </div>

      <div className="p-4">
        <div className="line-clamp-2 text-sm font-semibold text-zinc-900">
          {gig.tenCongViec || "Untitled gig"}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-zinc-500">
            {gig.danhGia !== undefined ? `${gig.danhGia} reviews` : ""}
          </div>

          <div className="rounded-full bg-zinc-900 px-3 py-1 text-sm font-bold text-white">
            ${gig.giaTien ?? "-"}
          </div>
        </div>
      </div>
    </Link>
  );
}
