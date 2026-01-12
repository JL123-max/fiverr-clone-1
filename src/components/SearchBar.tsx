"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const sp = useSearchParams();

  const initial = sp.get("keyword") ?? "";
  const [q, setQ] = useState(initial);

  const pageSize = useMemo(() => sp.get("pageSize") ?? "12", [sp]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const keyword = q.trim();
    const next = new URLSearchParams();
    if (keyword) next.set("keyword", keyword);
    next.set("pageIndex", "1");
    next.set("pageSize", pageSize);
    router.push(`/search?${next.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-xl items-center gap-2">
      <div className="flex w-full items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm focus-within:ring-4 focus-within:ring-emerald-100">
        <span className="text-slate-400">🔎</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search for services..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </div>

      <button className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800">
        Search
      </button>
    </form>
  );
}
