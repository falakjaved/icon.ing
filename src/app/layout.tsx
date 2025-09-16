import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Falak’s Project",
  description: "A neat Next.js + Tailwind setup",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">✨ Falak’s App</h1>
            <nav className="space-x-6 text-gray-700 font-medium">
              <a href="#" className="hover:text-blue-500">Home</a>
              <a href="#" className="hover:text-blue-500">About</a>
              <a href="#" className="hover:text-blue-500">Contact</a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow container mx-auto px-6 py-12">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 border-t mt-12">
          <div className="container mx-auto px-6 py-4 text-center text-gray-600">
            © {new Date().getFullYear()} Falak’s Project. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
