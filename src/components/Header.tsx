import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Header({ loggedIn }: { loggedIn: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-green-500 to-emerald-600 text-white font-black">
            f
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            fiverr<span className="text-emerald-600">.</span>
          </span>
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBar />
        </div>

        <nav className="flex items-center gap-2">
          <Link
            href="/orders"
            className="rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
          >
            Orders
          </Link>

          {loggedIn ? (
            <>
              <Link
                href="/admin"
                className="rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              >
                Admin
              </Link>
              <form action="/api/auth/logout" method="post">
                <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm hover:bg-slate-50">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/auth/signin"
                className="rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              >
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Join
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* mobile search */}
      <div className="border-t px-4 py-3 md:hidden">
        <div className="mx-auto max-w-6xl">
          <SearchBar />
        </div>
      </div>
    </header>
  );
}
