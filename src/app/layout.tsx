import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Cycle Store",
  description: "Simple Cycle Store built with Next.js 15 + Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white p-4 shadow">
          <nav className="container mx-auto flex gap-6">
            <a href="/" className="hover:underline">Home</a>
            <a href="/mountain-bike" className="hover:underline">Mountain Bike</a>
            <a href="/road-bike" className="hover:underline">Road Bike</a>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center py-4 mt-10">
          © {new Date().getFullYear()} Cycle Store
        </footer>
      </body>
    </html>
  );
}
