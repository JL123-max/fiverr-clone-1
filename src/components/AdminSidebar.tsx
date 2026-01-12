import Link from "next/link";

const items = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/gigs", label: "Gigs" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/subcategories", label: "Subcategories" },
  { href: "/admin/hirings", label: "Hirings" },
  { href: "/admin/reviews", label: "Reviews" },
];

export default function AdminSidebar() {
  return (
    <aside className="w-full max-w-60 border-r p-4">
      <div className="mb-3 text-sm font-semibold text-gray-700">Admin</div>
      <div className="flex flex-col gap-2">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="rounded-md px-3 py-2 text-sm hover:bg-gray-50">
            {it.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
