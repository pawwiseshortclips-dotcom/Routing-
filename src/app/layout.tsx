import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "My App",
  description: "Simple Next.js app with navigation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-50 text-black dark:bg-black dark:text-zinc-50">
        <header className="border-b border-black/10 bg-white/90 px-6 py-4 dark:border-white/10 dark:bg-zinc-950/90">
          <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 text-sm sm:text-base">
            <Link href="/" className="hover:text-slate-700 dark:hover:text-zinc-200">
              Home
            </Link>
            <Link href="/about" className="hover:text-slate-700 dark:hover:text-zinc-200">
              About
            </Link>
            <Link href="/student" className="hover:text-slate-700 dark:hover:text-zinc-200">
              Student
            </Link>
            <Link href="/contact" className="hover:text-slate-700 dark:hover:text-zinc-200">
              Contact
            </Link>
          </nav>
        </header>
        <main className="flex min-h-[calc(100vh-72px)] flex-1">{children}</main>
      </body>
    </html>
  );
}
