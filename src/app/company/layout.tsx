export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-extrabold text-zinc-900">Company</h1>
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">{children}</div>
    </div>
  );
}
