import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EventLab",
  description: "A tiny analytics playground for the data team workshop.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-6">
            <Link href="/" className="font-bold text-lg text-blue-600">
              EventLab
            </Link>
            <div className="flex gap-4 text-sm">
              <Link
                href="/track"
                className="text-slate-700 hover:text-blue-600"
              >
                Track Events
              </Link>
              <Link
                href="/dashboard"
                className="text-slate-700 hover:text-blue-600"
              >
                Dashboard
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-4 text-xs text-slate-500">
            EventLab — workshop scaffold
          </div>
        </footer>
      </body>
    </html>
  );
}
