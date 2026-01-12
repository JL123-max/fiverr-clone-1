import "./globals.css";
import Header from "@/components/Header";
import { isLoggedIn } from "@/lib/auth";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Fiverr Clone",
  description: "Next.js Fiverr Clone",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const loggedIn = await isLoggedIn(); // ✅ server
  return (
    <html lang="en">
      <body>
        <Header loggedIn={loggedIn} />
        <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
