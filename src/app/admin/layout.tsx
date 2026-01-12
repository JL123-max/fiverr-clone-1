import AdminSidebar from "@/components/AdminSidebar";
import { isLoggedIn } from "@/lib/auth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isLoggedIn()) {
    return (
      <div className="rounded-2xl border p-6">
        <h1 className="text-xl font-bold">Admin</h1>
        <p className="mt-2 text-sm text-gray-600">Please sign in to access admin pages.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] gap-4 rounded-2xl border">
      <AdminSidebar />
      <div className="flex-1 p-4">{children}</div>
    </div>
  );
}
