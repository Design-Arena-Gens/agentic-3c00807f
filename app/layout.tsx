import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Plantillas de CV 2025',
  description: '40 plantillas modernas de curr?culum para 2025 con previsualizaci?n y exportaci?n a PDF.',
  metadataBase: new URL('https://agentic-3c00807f.vercel.app'),
  openGraph: {
    title: 'Plantillas de CV 2025',
    description: 'Explora 40 plantillas de CV modernas listas para imprimir.',
    url: 'https://agentic-3c00807f.vercel.app',
    siteName: 'Plantillas de CV 2025',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">CV 2025</Link>
            <nav className="text-sm text-gray-600">
              <a href="https://agentic-3c00807f.vercel.app" className="hover:text-gray-900">Producci?n</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="mt-10 border-t py-6 text-center text-sm text-gray-500">
          Hecho con Next.js + Tailwind CSS
        </footer>
      </body>
    </html>
  );
}
