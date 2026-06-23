import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";

export const metadata = {
  title: "Student Portal",
  description: "A polished student portal with clear navigation and modern UI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="flex min-h-full flex-col text-slate-900 selection:bg-cyan-300 selection:text-slate-900 dark:text-slate-100">
        <SiteHeader />
        <main className="flex min-h-[calc(100vh-96px)] flex-1 items-stretch justify-center px-4 py-10 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
