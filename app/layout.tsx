import type { Metadata } from "next";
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
  title: "Zeltra Ads · Guionizacion",
  description: "Generacion de ideas y guiones para anuncios de Meta Ads",
};

const navItems = [
  { href: "/", label: "Ideas" },
  { href: "/brief", label: "Brief" },
  { href: "/swipe-file", label: "Swipe File" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-black/10 sticky top-0 bg-white z-10">
          <nav className="flex gap-4 px-4 py-3 max-w-3xl mx-auto overflow-x-auto">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium whitespace-nowrap hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>
        <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
